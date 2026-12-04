---
title: Spring Security Architecture
date: '2020-04-25'
spoiler: Authentication and Authorization (Access Control)
---

Based on the Spring reference document at https://spring.io/guides/topicals/spring-security-architecture.

Application security has a few independent concerns: **authentication** (who are you?) and **authorization** (what are you allowed to do?). Because the two words look so similar, *access control* is sometimes used in place of *authorization*.

## Authentication

The core strategy interface for authentication is `AuthenticationManager`:
```jsx
public interface AuthenticationManager {

  Authentication authenticate(Authentication authentication)
    throws AuthenticationException;
}
```
`AuthenticationManager.authenticate` does one of three things:
* Returns an `Authentication` with `authenticated=true` if the input is valid.
* Throws `AuthenticationException` if the input is invalid.
* Returns `null` if it cannot decide.

`AuthenticationException` is a runtime exception. Even if you don't handle it, you'll still get an HTTP 401 response — with or without `WWW-Authenticate`.

The most common implementation of `AuthenticationManager` is `ProviderManager`. `ProviderManager` delegates to a chain of `AuthenticationProvider` instances. Each `AuthenticationProvider` is a bit like its own `AuthenticationManager`:

```jsx
public interface AuthenticationProvider {

	Authentication authenticate(Authentication authentication)
			throws AuthenticationException;

	boolean supports(Class<?> authentication);

}
```

The `supports()` method says whether this provider can handle the kind of `Authentication` that will be passed to `authenticate()`.
`ProviderManager` can support several auth mechanisms by chaining providers together.

![A ProviderManager can optionally have another ProviderManager as a parent](./ProviderManager.png)

A `ProviderManager` can optionally have another `ProviderManager` as its parent. If none of its own providers can authenticate the request, the request falls through to the parent.
An application might have logical resource groups, e.g. under `/api/`. Each group has its own dedicated `AuthenticationManager` (i.e. `ProviderManager`), and they can share a common parent — often called the global manager. Anything the children don't handle falls through to it.

## Customizing Authentication Managers
Spring Security ships helper classes for setting up basic authentication-manager features. The most common is `AuthenticationManagerBuilder`. It makes it easy to configure in-memory, JDBC, or LDAP user details — or a custom `UserDetailsService`.
* The snippet below configures the **global** `AuthenticationManager`. Because the `initialize` method is `@Autowired`, it configures the global manager.

```jsx
@Configuration
public class ApplicationSecurity extends WebSecurityConfigurerAdapter {

   ... // web stuff here

  @Autowired
  public void initialize(AuthenticationManagerBuilder builder, DataSource dataSource) {
    builder.jdbcAuthentication().dataSource(dataSource).withUser("dave")
      .password("secret").roles("USER");
  }
}
```
* The snippet below builds a **local** `AuthenticationManager` instead, because `configure` is used as an `@Override`:

```jsx
@Configuration
public class ApplicationSecurity extends WebSecurityConfigurerAdapter {

  @Autowired
  DataSource dataSource;

   ... // web stuff here

  @Override
  public void configure(AuthenticationManagerBuilder builder) {
    builder.jdbcAuthentication().dataSource(dataSource).withUser("dave")
      .password("secret").roles("USER");
  }
}
```

Spring Boot gives you a ready-made single-user `AuthenticationManager` out of the box — until you implement your own.

## Authorization or Access Control
* Once authentication is done, we move to authorization. The core strategy here is `AccessDecisionManager`. Just like `ProviderManager` delegates to a chain of `AuthenticationProviders`, `AccessDecisionManager` delegates to a chain of `AccessDecisionVoter` instances. There are three built-in implementations.
`AccessDecisionVoter` needs the `Authentication` (representing the principal) and a secure `Object` described by `ConfigAttributes`:


```jsx
boolean supports(ConfigAttribute attribute);

boolean supports(Class<?> clazz);

int vote(Authentication authentication, S object,
        Collection<ConfigAttribute> attributes);
```

// todo: expand this section

## Web Security
Spring Security on the web is built on top of Servlet filters.
![When a web client sends a request, the container decides which filter and servlet to run based on the request URI](./filters.png)
When a web client sends a request, the container decides which filter and servlet to run based on the request URI. In most cases a servlet handles the request, but filters form an ordered chain. A filter can short-circuit the rest of the chain if it wants to handle the request itself, and it can modify the request and response objects. Filter order matters. Order can be set in two ways:
* The filter's `@Bean` can be annotated with `@Order` or implement `Ordered`.
* Or as part of a `FilterRegistrationBean`.

Some built-in filters want to decide their own order. For example, `SessionRepositoryFilter` wants to be near the front but doesn't force earlier filters out of its way.
Spring Security itself is installed as a single filter whose type is `FilterChainProxy`.
In a Spring Boot application, the security filter is registered as an `@Bean` in the `ApplicationContext` and applies to every request. Its order is set by `SecurityProperties.DEFAULT_FILTER_ORDER`.

![FilterChainProxy](./security-filters.png)

Looking at the diagram above, even though multiple filters appear, there is really only one physical filter. That filter is `FilterChainProxy`. `FilterChainProxy` is a bean, and every filter it contains implements the servlet `Filter` interface. Each of them can veto the rest of the chain.
The Spring Security filter can contain more than one filter chain and dispatches each incoming request to the first chain that matches.
The diagram below shows a request to `/foo/**` being dispatched to the `/**` chain — the important rule is that only one chain gets each request.

![FilterChainProxy dispatch](./security-filters-dispatch.png)

## Creating and Customizing Filter Chains
```jsx
@Configuration
@Order(SecurityProperties.BASIC_AUTH_ORDER - 10)
public class ApplicationConfigurerAdapter extends WebSecurityConfigurerAdapter {
  @Override
  protected void configure(HttpSecurity http) throws Exception {
    http.antMatcher("/foo/**")
     ...;
  }
}
```
In the example above, `@Order` is used to run this filter chain *before* basic auth by giving it a lower order number.
Another option would have been to set `security.basic.enabled=false`.

Many applications have completely different access rules for one set of resources compared to another. For example, an application that hosts a UI and a backing API might support cookie-based authentication with a redirect to a login page for the UI parts, and token-based authentication with a 401 response to unauthenticated requests for the API parts. Each set of resources has its own `WebSecurityConfigurerAdapter` with a unique order and its own request matcher. If the matching rules overlap, the earliest-ordered filter chain wins.

```jsx
@Configuration
@Order(SecurityProperties.BASIC_AUTH_ORDER - 10)
public class ApplicationConfigurerAdapter extends WebSecurityConfigurerAdapter {
  @Override
  protected void configure(HttpSecurity http) throws Exception {
    http.antMatcher("/foo/**")
      .authorizeRequests()
        .antMatchers("/foo/bar").hasRole("BAR")
        .antMatchers("/foo/spam").hasRole("SPAM")
        .anyRequest().isAuthenticated();
  }
}
```

**Request matcher vs filter chain:** one of the easiest mistakes when configuring Spring Security is forgetting that these matchers apply to different processes — one is a request matcher for the whole filter chain, and the other is only used to choose the access rule to apply.

* **Combining application security rules with actuator rules.** If you use Spring Boot Actuator to manage endpoints, those endpoints get secured too, with their own filter chain. Its order is given by `ManagementServerProperties.BASIC_AUTH_ORDER`, which is 5 lower than `SecurityProperties`. If you want your default security rules to apply to actuator endpoints as well, give actuator a higher order:

```jsx
@Configuration
@Order(ManagementServerProperties.BASIC_AUTH_ORDER + 1)
public class ApplicationConfigurerAdapter extends WebSecurityConfigurerAdapter {
  @Override
  protected void configure(HttpSecurity http) throws Exception {
    http.antMatcher("/foo/**")
     ...;
  }
}
```

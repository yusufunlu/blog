---
title: What is Neo4J Graph DB, with a Spring example
date: '2020-06-15'
spoiler: What is Neo4J Graph DB, with a Spring example
---

## What is a graph database
Graph databases are relationship- and connection-oriented. That focus is the point — they give us more features for how data relates to other data. They do this using a graph data structure, generally built on two primitives: **nodes** and **edges**. Nodes carry the data, edges carry the relationships. Graph databases are a NoSQL family, built to work around the problems of RDBMS — that is, SQL-based (technically a misnomer) systems. As the name suggests (*relational database management system*), RDBMS does have relationships too. Some graph databases use a relational engine underneath and store graph data on top; others are key-value or document oriented. OrientDB, for example, is a document-oriented graph database. In graph-oriented ones, one document contains a pointer to another, and that pointer is called an edge — the pointer *is* the relationship. This is what makes retrieve operations fast.

You cannot use SQL to query a graph database. Different query languages exist for this, but none has become the single standard that SQL is. Some examples: Gremlin, SPARQL, and Cypher.

coming soon...

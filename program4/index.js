const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Sample data
const students = [
    { id: '1', name: 'Anivaran', age: 20 },
    { id: '2', name: 'Rahul', age: 21 }
];

// Define GraphQL Schema
const schema = buildSchema(`
    type Student {
        id: ID
        name: String
        age: Int
    }

    type Query {
        getStudents: [Student]
        getStudent(id: ID!): Student
    }

    type Mutation {
        addStudent(name: String!, age: Int!): Student
    }
`);

// Resolver functions
const root = {
    getStudents: () => students,

    getStudent: ({ id }) => {
        return students.find(student => student.id === id);
    },

    addStudent: ({ name, age }) => {
        const student = {
            id: String(students.length + 1),
            name: name,
            age: age
        };

        students.push(student);
        return student;
    }
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log('Server running at http://localhost:4000/graphql');
});
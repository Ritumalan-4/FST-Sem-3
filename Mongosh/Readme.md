Microsoft Windows [Version 10.0.26300.9974]
(c) Microsoft Corporation. All rights reserved.

C:\Users\varun and ritu>use studentDB
'use' is not recognized as an internal or external command,
operable program or batch file.

C:\Users\varun and ritu>monosh
'monosh' is not recognized as an internal or external command,
operable program or batch file.

C:\Users\varun and ritu>mongosh
Current Mongosh Log ID: 6b03c7118c374ba8252d0f6a
Connecting to:          mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.14.2
Using MongoDB:          9.0.8
Using Mongosh:          2.14.2
mongosh 2.14.3 is available for download: https://www.mongodb.com/try/download/shell

For mongosh info see: https://www.mongodb.com/docs/mongodb-shell/

------
   The server generated these startup warnings when booting
   2026-11-20T11:34:47.055+05:30: Access control is not enabled for the database. Read and write access to data and configuration is unrestricted
------

test> use studentDB
switched to db studentDB
studentDB> db.createCollection("students")
{ ok: 1 }
studentDB> db.students.insertMany([
|     {
|         rollNo: 1,
|         name: "Ritu",
|         age: 21,
|         course: "B.Tech",
|         city: "Ghaziabad"
|     },
|     {
|         rollNo: 2,
|         name: "Priya",
|         age: 19,
|         course: "BCA",
|         city: "Delhi"
|     },
|     {
|         rollNo: 3,
|         name: "Rahul",
|         age: 22,
|         course: "B.Tech",
|         city: "Noida"
|     },
|     {
|         rollNo: 4,
|         name: "Aman",
|         age: 20,
|         course: "BBA",
|         city: "Meerut"
|     },
|     {
|         rollNo: 5,
|         name: "Neha",
|         age: 23,
|         course: "BCA",
|         city: "Ghaziabad"
|     }
| ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b03c7508c374ba8252d0f6b'),
    '1': ObjectId('6b03c7508c374ba8252d0f6c'),
    '2': ObjectId('6b03c7508c374ba8252d0f6d'),
    '3': ObjectId('6b03c7508c374ba8252d0f6e'),
    '4': ObjectId('6b03c7508c374ba8252d0f6f')
  }
}
studentDB> db.students.updateOne(
|     { name: "Ritu" },
|     { $set: { age: 22 } }
| )
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
studentDB> db.students.find({ name: "Ritu" })
[
  {
    _id: ObjectId('6b03c7508c374ba8252d0f6b'),
    rollNo: 1,
    name: 'Ritu',
    age: 22,
    course: 'B.Tech',
    city: 'Ghaziabad'
  }
]
studentDB> db.students.deleteOne({ name: "Priya" })
{ acknowledged: true, deletedCount: 1 }
studentDB> db.students.find()
[
  {
    _id: ObjectId('6b03c4977b117d3d644acb6d'),
    rollNo: 2,
    name: 'Diya',
    age: 21,
    branch: 'IT',
    marks: 91
  },
  {
    _id: ObjectId('6b03c4977b117d3d644acb6e'),
    rollNo: 3,
    name: 'Kabir',
    age: 19,
    branch: 'CSE',
    marks: 74,
    department: 'Computer Science'
  },
  {
    _id: ObjectId('6b03c4977b117d3d644acb6f'),
    rollNo: 4,
    name: 'Meera',
    age: 22,
    branch: 'ECE',
    marks: 88
  },
  {
    _id: ObjectId('6b03c7508c374ba8252d0f6b'),
    rollNo: 1,
    name: 'Ritu',
    age: 22,
    course: 'B.Tech',
    city: 'Ghaziabad'
  },
  {
    _id: ObjectId('6b03c7508c374ba8252d0f6d'),
    rollNo: 3,
    name: 'Rahul',
    age: 22,
    course: 'B.Tech',
    city: 'Noida'
  },
  {
    _id: ObjectId('6b03c7508c374ba8252d0f6e'),
    rollNo: 4,
    name: 'Aman',
    age: 20,
    course: 'BBA',
    city: 'Meerut'
  },
  {
    _id: ObjectId('6b03c7508c374ba8252d0f6f'),
    rollNo: 5,
    name: 'Neha',
    age: 23,
    course: 'BCA',
    city: 'Ghaziabad'
  }
]
student
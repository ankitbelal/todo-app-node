import { EntitySchema } from "typeorm";
export const User = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: {
      type: "int",
      primary: true,
      generated: true,
    },
    name: {
      type: "varchar",
    },
    email: {
      type: "varchar",
      unique: true,
    },
    contact: {
        type:"varchar",
        length:15,
        nullable:true,
        unique:true
    },
    password: {
      type: "varchar",
    },
    created_at: {
      type: "timestamp",
      createDate: true,
    },
    updated_at: {
      type: "timestamp",
      updateDate: true,
    },
 
  },
     relations: {
      todos: {
        type: "one-to-many",
        target: "Todo",
        inverseSide: "user",
      },
    },
});

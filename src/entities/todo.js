import { EntitySchema, JoinColumn } from "typeorm";
export const Todo = new EntitySchema({
  name: "Todo",
  tableName: "todos",
  columns: {
    id: {
      type: "int",
      primary: true,
      generated: true,
    },
    title: {
      type: "varchar",
    },
    description: {
      type: "text",
      nullable:true
    },
    status: {
      type: "enum",
      enum: ["pending", "in progress", "completed"],
      default: "pending",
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
  relations:{
    user:{
    type:"many-to-one",
    target:"User",
    JoinColumn:true,
    eager:true
    },
  },
});

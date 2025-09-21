import { table } from "node:console";
import { Table, TableForeignKey } from "typeorm";

export class CreateTodos1758458905307{

 async up(queryRunner){
        await queryRunner.createTable(new Table({
        name:"todos",
        columns:[
            {name:"id",type:"int",isPrimary:true,isGenerated:true,generationStrategy:"increment"},
             { name: "title", type: "varchar" },
        { name: "description", type: "text", isNullable: true },
        { name: "status", type: "enum", enum: ["pending", "in progress", "completed"], default: "'pending'" },
        { name: "created_at", type: "timestamp", default: "CURRENT_TIMESTAMP" },
        { name: "updated_at", type: "timestamp", default: "CURRENT_TIMESTAMP" },
        { name: "userId", type: "int" },
        ],
        }));
        
        await queryRunner.createForeignKey("todos",new TableForeignKey({
            columnNames:["userId"],
            referencedColumnNames:["id"],
            referencedTableName:"users",
            onDelete:"CASCADE"
        }));
    }

async down(queryRunner){
            await queryRunner.dropTable("todos");

    }

}

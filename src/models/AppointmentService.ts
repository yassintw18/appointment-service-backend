import { DataTypes, Model, Optional } from "sequelize";

import { sequelize } from "../config/database";

export interface AppointmentServiceAttributes {
  id: string;
  name: string;
  description: string | null;
  price: number;
  showTime: number | null;
  order: number;
  isRemove: boolean;
  isPublic: boolean;
  shopId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type AppointmentServiceCreationAttributes = Optional<
  AppointmentServiceAttributes,
  "id" | "description" | "showTime" | "order" | "isRemove" | "isPublic" | "createdAt" | "updatedAt"
>;

export class AppointmentService
  extends Model<AppointmentServiceAttributes, AppointmentServiceCreationAttributes>
  implements AppointmentServiceAttributes
{
  declare id: string;
  declare name: string;
  declare description: string | null;
  declare price: number;
  declare showTime: number | null;
  declare order: number;
  declare isRemove: boolean;
  declare isPublic: boolean;
  declare shopId: string;
  declare createdAt: Date;
  declare updatedAt: Date;
}

AppointmentService.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    price: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    showTime: {
      field: "showTime",
      type: DataTypes.INTEGER,
      allowNull: true
    },
    order: {
      field: "order",
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    isRemove: {
      field: "isRemove",
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    isPublic: {
      field: "isPublic",
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    shopId: {
      field: "ShopId",
      type: DataTypes.UUID,
      allowNull: false
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  },
  {
    sequelize,
    modelName: "AppointmentService",
    tableName: "AppointmentServices",
    indexes: [
      {
        fields: ["ShopId"]
      }
    ]
  }
);


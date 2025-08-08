import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';
import { VisitLog } from './VisitLog';

// Url attributes interface
export interface UrlAttributes {
  id: string;
  originalUrl: string;
  shortCode: string;
  title?: string;
  description?: string;
  visits: number;
  isActive: boolean;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Url creation attributes (id, visits, isActive, createdAt, updatedAt are optional)
export interface UrlCreationAttributes extends Optional<UrlAttributes, 'id' | 'title' | 'description' | 'visits' | 'isActive' | 'expiresAt' | 'createdAt' | 'updatedAt'> {}

// Url model class
export class Url extends Model<UrlAttributes, UrlCreationAttributes> implements UrlAttributes {
  public id!: string;
  public originalUrl!: string;
  public shortCode!: string;
  public title?: string;
  public description?: string;
  public visits!: number;
  public isActive!: boolean;
  public expiresAt?: Date;
  public visitLogs?: VisitLog[];
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Initialize Url model
Url.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    originalUrl: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'original_url',
      validate: {
        isUrl: true,
      },
    },
    shortCode: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: true,
      field: 'short_code',
      validate: {
        len: [3, 10],
      },
    },
    title: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    visits: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: 'is_active',
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'expires_at',
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'created_at',
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'updated_at',
    },
  },
  {
    sequelize,
    modelName: 'Url',
    tableName: 'urls',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['short_code'],
      },
      {
        fields: ['is_active'],
      },
      {
        fields: ['created_at'],
      },
    ],
  }
);

export default Url;

import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// VisitLog attributes interface
export interface VisitLogAttributes {
  id: string;
  urlId: string;
  userAgent?: string;
  ipAddress?: string;
  referer?: string;
  country?: string;
  city?: string;
  visitedAt: Date;
}

// VisitLog creation attributes (id and visitedAt are optional)
export interface VisitLogCreationAttributes extends Optional<VisitLogAttributes, 'id' | 'userAgent' | 'ipAddress' | 'referer' | 'country' | 'city' | 'visitedAt'> {}

// VisitLog model class
export class VisitLog extends Model<VisitLogAttributes, VisitLogCreationAttributes> implements VisitLogAttributes {
  public id!: string;
  public urlId!: string;
  public userAgent?: string;
  public ipAddress?: string;
  public referer?: string;
  public country?: string;
  public city?: string;
  public readonly visitedAt!: Date;
}

// Initialize VisitLog model
VisitLog.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    urlId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'urls',
        key: 'id',
      },
      field: 'url_id',
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
    userAgent: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'user_agent',
    },
    ipAddress: {
      type: DataTypes.STRING(45), // IPv6 max length
      allowNull: true,
      field: 'ip_address',
    },
    referer: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'referer',
    },
    country: {
      type: DataTypes.STRING(2), // ISO 3166-1 alpha-2
      allowNull: true,
      field: 'country',
    },
    city: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    visitedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'visited_at',
    },
  },
  {
    sequelize,
    modelName: 'VisitLog',
    tableName: 'visit_logs',
    timestamps: false, // We only need visitedAt
    indexes: [
      {
        fields: ['url_id'],
      },
      {
        fields: ['visited_at'],
      },
      {
        fields: ['country'],
      },
    ],
  }
);

export default VisitLog;

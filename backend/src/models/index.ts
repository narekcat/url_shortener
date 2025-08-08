import { Url } from './Url';
import { VisitLog } from './VisitLog';

// Define associations
Url.hasMany(VisitLog, {
  foreignKey: 'urlId',
  as: 'visitLogs',
  onDelete: 'CASCADE',
});

VisitLog.belongsTo(Url, {
  foreignKey: 'urlId',
  as: 'url',
});

// Export all models
export {
  Url,
  VisitLog,
};

// Export model interfaces
export type { UrlAttributes, UrlCreationAttributes } from './Url';
export type { VisitLogAttributes, VisitLogCreationAttributes } from './VisitLog';

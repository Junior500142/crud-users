import pool from '../config/database';

interface AuditLogData {
  action: string;
  entity: string;
  entityId: number;
  details: object;
  performedBy: number;
}

export const auditRepository = {
  async create(logData: AuditLogData): Promise<void> {
    await pool.execute(
      'INSERT INTO audit_logs (action, entity, entityId, details, performedBy) VALUES (?, ?, ?, ?, ?)',
      [
        logData.action,
        logData.entity,
        logData.entityId,
        JSON.stringify(logData.details),
        logData.performedBy,
      ]
    );
  },
};

'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('visit_logs', {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4
      },
      url_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'urls',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      user_agent: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      ip_address: {
        type: Sequelize.STRING(45), // IPv6 max length
        allowNull: true
      },
      referer: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      country: {
        type: Sequelize.STRING(2), // ISO 3166-1 alpha-2
        allowNull: true
      },
      city: {
        type: Sequelize.STRING,
        allowNull: true
      },
      visited_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });

    // Add indexes
    await queryInterface.addIndex('visit_logs', ['url_id'], {
      name: 'visit_logs_url_id_index'
    });
    
    await queryInterface.addIndex('visit_logs', ['visited_at'], {
      name: 'visit_logs_visited_at_index'
    });
    
    await queryInterface.addIndex('visit_logs', ['country'], {
      name: 'visit_logs_country_index'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('visit_logs');
  }
};

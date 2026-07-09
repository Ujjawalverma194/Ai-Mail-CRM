/**
 * @file Data Models and Service Contracts
 * Contains JSDoc type definitions for the API payloads and domain entities.
 * This ensures consistency across the frontend app for IDE autocomplete and documentation.
 */

/**
 * @typedef {Object} ApiError
 * @property {string} message - Human-readable error message.
 * @property {string} [code] - Application-specific error code.
 * @property {Record<string, string[]>} [validationErrors] - Field-level validation errors (e.g. { "email": ["Invalid format"] })
 */

/**
 * @template T
 * @typedef {Object} ApiResponse
 * @property {boolean} success - Indicates if the request was successful.
 * @property {T} data - The payload returned from the API.
 * @property {string} [message] - Optional success message.
 */

/**
 * @template T
 * @typedef {Object} PaginatedResponse
 * @property {T[]} data - Array of entities for the current page.
 * @property {Object} meta - Pagination metadata.
 * @property {number} meta.currentPage
 * @property {number} meta.totalPages
 * @property {number} meta.totalItems
 * @property {number} meta.itemsPerPage
 */

/**
 * @typedef {Object} PaginationQuery
 * @property {number} [page=1]
 * @property {number} [limit=10]
 * @property {string} [sortBy]
 * @property {string} [sortOrder='asc'|'desc']
 */

/**
 * @typedef {Object} User
 * @property {string} id - Unique identifier.
 * @property {string} email - User's email address.
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} role - e.g., 'ADMIN', 'MARKETING_MANAGER'
 * @property {string} organizationId
 * @property {string} createdAt - ISO DateTime string.
 * @property {string} updatedAt - ISO DateTime string.
 */

/**
 * @typedef {Object} Organization
 * @property {string} id
 * @property {string} name
 * @property {string} plan - e.g., 'FREE', 'PRO', 'ENTERPRISE'
 * @property {boolean} isActive
 * @property {string} createdAt
 */

/**
 * @typedef {Object} Contact
 * @property {string} id
 * @property {string} email
 * @property {string} [firstName]
 * @property {string} [lastName]
 * @property {Record<string, any>} [customFields]
 * @property {string[]} tags
 * @property {string} status - 'SUBSCRIBED', 'UNSUBSCRIBED', 'BOUNCED'
 * @property {string} organizationId
 * @property {string} createdAt
 */

/**
 * @typedef {Object} Campaign
 * @property {string} id
 * @property {string} name
 * @property {string} subjectLine
 * @property {string} templateId
 * @property {string} status - 'DRAFT', 'SCHEDULED', 'SENDING', 'SENT', 'FAILED'
 * @property {string} [scheduledAt] - ISO DateTime string.
 * @property {number} sentCount
 * @property {number} openCount
 * @property {number} clickCount
 * @property {string} organizationId
 * @property {string} createdAt
 */

/**
 * @typedef {Object} Template
 * @property {string} id
 * @property {string} name
 * @property {string} htmlContent
 * @property {string} [designContent] - JSON structure for drag & drop builder
 * @property {string[]} tags
 * @property {string} organizationId
 * @property {string} createdAt
 */

/**
 * @typedef {Object} Automation
 * @property {string} id
 * @property {string} name
 * @property {string} trigger - 'ON_SUBSCRIBE', 'ON_TAG_ADDED', 'ON_DATE'
 * @property {Record<string, any>} workflow - JSON structure of the automation nodes/edges
 * @property {string} status - 'ACTIVE', 'PAUSED'
 * @property {string} organizationId
 * @property {string} createdAt
 */

/**
 * @typedef {Object} Report
 * @property {string} id
 * @property {string} name
 * @property {string} type - 'CAMPAIGN_PERFORMANCE', 'AUDIENCE_GROWTH'
 * @property {Record<string, any>} data - Aggregated analytics data
 * @property {string} generatedAt
 */

/**
 * @typedef {Object} Notification
 * @property {string} id
 * @property {string} title
 * @property {string} message
 * @property {string} type - 'INFO', 'WARNING', 'ERROR', 'SUCCESS'
 * @property {boolean} isRead
 * @property {string} userId
 * @property {string} createdAt
 */

/**
 * @typedef {Object} SMTPProvider
 * @property {string} id
 * @property {string} name - e.g., 'SendGrid', 'AWS SES', 'Mailgun'
 * @property {string} host
 * @property {number} port
 * @property {string} username
 * @property {boolean} isDefault
 * @property {string} organizationId
 * @property {string} createdAt
 */

export {};

/**
 * @typedef {'completed' | 'current' | 'available' | 'locked'} NodeStatus
 * @typedef {'lesson' | 'milestone' | 'final'} NodeType
 * @typedef {'beginner' | 'intermediate' | 'advanced'} SkillLevel
 * @typedef {'video' | 'reading' | 'hands-on' | 'projects' | 'mixed'} LearningStyle
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} avatar
 * @property {number} streak
 * @property {number} topicsCompleted
 * @property {number} learningTimeMinutes
 * @property {number} milestonesReached
 * @property {string} joinedAt
 */

/**
 * @typedef {Object} Resource
 * @property {string} title
 * @property {string} type - 'docs' | 'video' | 'tutorial' | 'exercise'
 * @property {string} url
 */

/**
 * @typedef {Object} RoadmapNode
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {NodeStatus} status
 * @property {NodeType} type
 * @property {number} estimatedMinutes
 * @property {string} stageId
 * @property {string[]} prerequisites
 * @property {Resource[]} resources
 * @property {string} practice
 * @property {number} order
 */

/**
 * @typedef {Object} Stage
 * @property {string} id
 * @property {string} name
 * @property {number} order
 * @property {string} description
 */

/**
 * @typedef {Object} Roadmap
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {string} shortDescription
 * @property {SkillLevel} level
 * @property {LearningStyle} learningStyle
 * @property {Stage[]} stages
 * @property {RoadmapNode[]} nodes
 * @property {number} completedCount
 * @property {number} totalCount
 * @property {string} estimatedWeeks
 * @property {string} createdAt
 * @property {string} currentNodeId
 */

/**
 * @typedef {Object} Progress
 * @property {string} roadmapId
 * @property {number} percentage
 * @property {number} completedNodes
 * @property {number} totalNodes
 * @property {string} currentStage
 * @property {number} stageNumber
 * @property {number} totalStages
 */

export {};

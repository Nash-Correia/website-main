'use strict'
const { sanitizeEntity } = require('strapi-utils')
const { pick } = require('lodash')

/**
 * Read the documentation (https://strapi.io/documentation/v3.x/concepts/controllers.html#core-controllers)
 * to customize this controller
 */

async function filteredResults(ctx) {
  let entities
  const searchQ = ctx.query._where
    ? ctx.query._where['tags.title_contains']
    : ''
  const { _where, ...rest } = ctx.query
  let conditionalWhere = {}
  if (_where !== undefined) {
    const { category, _or } = _where
    conditionalWhere = {
      ...(category ? { category } : {}),
      ...(_or ? { _or } : {}),
    }
  }
  const queryParams = {
    ...rest,
    ...(Object.keys(conditionalWhere).length > 0
      ? { _where: conditionalWhere }
      : {}),
    title_contains: searchQ,
  }
  entities = await strapi.services['institutional-eye'].find(queryParams)

  if (ctx.query._where && ctx.query._where['tags.title_contains']) {
    let tagEntities = await strapi.services['institutional-eye'].find({
      _where: ctx.query._where,
    })
    let nonDuplicateTagEntities = entities.filter(entity => {
      let isDuplicate = false
      tagEntities.forEach(tagEntity => {
        if (tagEntity.id === entity.id) {
          isDuplicate = true
        }
      })
      return !isDuplicate
    })
    entities = [...tagEntities, ...nonDuplicateTagEntities]
  }
  return entities.map(entity =>
    sanitizeEntity(entity, { model: strapi.models['institutional-eye'] })
  )
}

async function ResultsCount(ctx) {
  let entities
  const searchQ = ctx.query._where
    ? ctx.query._where['tags.title_contains']
    : ''
  const { _where } = ctx.query

  let conditionalWhere = {}
  if (_where !== undefined) {
    const { category, _or } = _where
    conditionalWhere = {
      ...(category ? { category } : {}),
      ...(_or ? { _or } : {}),
    }
  }

  const queryParams = {
    _limit: -1,
    ...(Object.keys(conditionalWhere).length > 0
      ? { _where: conditionalWhere }
      : {}),
    title_contains: searchQ,
  }

  entities = await strapi.services['institutional-eye'].find(queryParams, [
    'tags',
  ])

  if (ctx.query._where && ctx.query._where['tags.title_contains']) {
    let tagEntities = await strapi.services['institutional-eye'].find(
      { _where: ctx.query._where, _limit: -1 },
      ['tags']
    )
    let nonDuplicateTagEntities = entities.filter(entity => {
      let isDuplicate = false
      tagEntities.forEach(tagEntity => {
        if (tagEntity.id === entity.id) {
          isDuplicate = true
        }
      })
      return !isDuplicate
    })
    entities = [...tagEntities, ...nonDuplicateTagEntities]
  }
  return entities.map(entity =>
    sanitizeEntity(entity, { model: strapi.models['institutional-eye'] })
  )
}

module.exports = {
  async find(ctx) {
    const results = await filteredResults(ctx)
    return results
  },
  async count(ctx) {
    const results = await ResultsCount(ctx)
    return results.length
  },
}

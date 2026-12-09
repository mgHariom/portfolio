import {defineQuery} from 'groq'

export const SITE_SETTINGS_QUERY = defineQuery(/* groq */ `
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    brandName,
    availabilityText,
    isAvailable,
    heroHeadline,
    heroSubheadline,
    primaryCtaLabel,
    secondaryCtaLabel,
    "resumePdfUrl": resumePdf.asset->url,
    githubUrl,
    linkedinUrl,
    email
  }
`)

export const FEATURED_PROJECTS_QUERY = defineQuery(/* groq */ `
  *[_type == "project" && featured == true] | order(orderRank asc)[0...3]{
    _id,
    orderRank,
    title,
    "slug": slug.current,
    category,
    status,
    featured,
    summary,
    techStack,
    interactiveWidget,
    repoUrl,
    liveUrl
  }
`)

export const LAB_PROJECTS_QUERY = defineQuery(/* groq */ `
  *[_type == "project" && (category == "Lab" || category == "Primer")] | order(orderRank asc){
    _id,
    orderRank,
    title,
    "slug": slug.current,
    category,
    status,
    featured,
    summary,
    techStack,
    interactiveWidget,
    repoUrl,
    liveUrl
  }
`)

export const PROJECT_BY_SLUG_QUERY = defineQuery(/* groq */ `
  *[_type == "project" && slug.current == $slug][0]{
    _id,
    orderRank,
    title,
    "slug": slug.current,
    category,
    status,
    featured,
    summary,
    techStack,
    interactiveWidget,
    repoUrl,
    liveUrl,
    writeup[]{
      ...,
      _type == "image" => {
        ...,
        "url": asset->url
      }
    }
  }
`)

export const SKILL_GROUPS_QUERY = defineQuery(/* groq */ `
  *[_type == "skillGroup"] | order(order asc){
    _id,
    order,
    category,
    skills[]{
      _key,
      name,
      tag
    }
  }
`)

export const TIMELINE_ITEMS_QUERY = defineQuery(/* groq */ `
  *[_type == "timelineItem"] | order(order asc){
    _id,
    order,
    type,
    title,
    organization,
    period,
    highlights
  }
`)

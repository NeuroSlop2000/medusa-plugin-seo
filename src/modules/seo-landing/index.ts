import { Module } from "@medusajs/framework/utils"
import SeoLandingModuleService from "./service"

export const SEO_LANDING_MODULE = "seoLanding"

export default Module(SEO_LANDING_MODULE, {
  service: SeoLandingModuleService,
})

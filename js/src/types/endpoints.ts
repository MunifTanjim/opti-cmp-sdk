// Auto-generated - DO NOT EDIT

import type { Response } from "../request/types.js";
import type * as Params from "./params.js";
import type * as Schema from "./schema.js";

export interface APIEndpoints {
  asset: {
    /**
     * Find URL of an asset by ID
     *
     * `GET /asset-urls/{asset_id}`
     */
    getAssetUrl: (
      params: Params.GetAssetUrlParams,
    ) => Promise<void>;
  };
  brandCompliance: {
    /**
     * **Experimental:** Get the brand compliance details of a draft of an asset of a task.
     *
     * `GET /tasks/{task_id}/assets/{asset_id}/drafts/{draft_id}/brand-compliance`
     *
     * @experimental
     */
    getTaskAssetDraftBrandCompliance: (
      params: Params.GetTaskAssetDraftBrandComplianceParams,
    ) => Promise<Response<Schema.TaskAssetDraftBrandComplianceResponse>>;
    /**
     * **Experimental:** Get a list of brand compliance categories.
     *
     * `GET /brand-compliance/categories`
     *
     * @experimental
     */
    listBrandComplianceCategories: (
      params: Params.ListBrandComplianceCategoriesParams,
    ) => Promise<Response<Schema.ListBrandComplianceCategoriesResponse>>;
    /**
     * **Experimental:** Update the brand compliance details of a draft of an asset of a task.
     *
     * `PUT /tasks/{task_id}/assets/{asset_id}/drafts/{draft_id}/brand-compliance`
     *
     * @experimental
     */
    updateTaskAssetDraftBrandCompliance: (
      params: Params.UpdateTaskAssetDraftBrandComplianceParams,
    ) => Promise<Response<Schema.TaskAssetDraftBrandComplianceResponse>>;
  };
  campaign: {
    /**
     * **Experimental:** Add an attachment to the campaign.
     *
     * `POST /campaigns/{id}/attachments`
     *
     * @experimental
     */
    addAttachmentToCampaign: (
      params: Params.AddAttachmentToCampaignParams,
    ) => Promise<Response<Schema.AttachmentResponse>>;
    /**
     * **Experimental:** Post a comment on a campaign.
     *
     * `POST /campaigns/{id}/comments`
     *
     * @experimental
     */
    addCommentToCampaign: (
      params: Params.AddCommentToCampaignParams,
    ) => Promise<Response<Schema.CampaignCommentResponse>>;
    /**
     * **Experimental:** Add a field to a campaign.
     *
     * `POST /campaigns/{id}/fields`
     *
     * @experimental
     */
    addFieldToCampaign: (
      params: Params.AddFieldToCampaignParams,
    ) => Promise<Response<Schema.ObjectFieldCreateResponse>>;
    /**
     * **Experimental:** Create a campaign
     *
     * `POST /campaigns`
     *
     * @experimental
     */
    createCampaign: (
      params: Params.CreateCampaignParams,
    ) => Promise<Response<Schema.CampaignResponse>>;
    /**
     * Get a campaign
     *
     * `GET /campaigns/{id}`
     */
    getCampaign: (
      params: Params.GetCampaignParams,
    ) => Promise<Response<Schema.CampaignResponse>>;
    /**
     * Get brief of the campaign
     *
     * `GET /campaigns/{id}/brief`
     */
    getCampaignBrief: (
      params: Params.GetCampaignBriefParams,
    ) => Promise<Response<Schema.CampaignBriefResponse>>;
    /**
     * **Experimental:** Get the list of fields of a campaign.
     *
     * `GET /campaigns/{id}/fields`
     *
     * @experimental
     */
    listCampaignFields: (
      params: Params.ListCampaignFieldsParams,
    ) => Promise<Response<Schema.ListCampaignFieldsResponse>>;
    /**
     * **Experimental:** Get a list of campaigns.
     *
     * `GET /campaigns`
     *
     * @experimental
     */
    listCampaigns: (
      params: Params.ListCampaignsParams,
    ) => Promise<Response<Schema.ListCampaignsResponse>>;
    /**
     * **Experimental:** Update a campaign
     *
     * `PATCH /campaigns/{id}`
     *
     * @experimental
     */
    updateCampaign: (
      params: Params.UpdateCampaignParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Update the field value of a campaign.
     *
     * `PUT /campaigns/{campaign_id}/fields/{field_id}`
     *
     * @experimental
     */
    updateCampaignField: (
      params: Params.UpdateCampaignFieldParams,
    ) => Promise<Response<Schema.CampaignFieldUpdateResponse>>;
  };
  compose: {
    /**
     * **Experimental:** Get a content schema. Returns 403 if Compose is not enabled for the organization.
     *
     * `GET /compose/content-schemas/{schema_id}`
     *
     * @experimental
     */
    getComposeContentSchema: (
      params: Params.GetComposeContentSchemaParams,
    ) => Promise<Response<Schema.ComposeContentSchemaResponse>>;
    /**
     * **Experimental:** Get all content schemas of the organization. The list is not paginated, so `pagination.next` and `pagination.previous` are always `null`. Returns 403 if Compose is not enabled for the organization.
     *
     * `GET /compose/content-schemas`
     *
     * @experimental
     */
    listComposeContentSchemas: (
      params: Params.ListComposeContentSchemasParams,
    ) => Promise<Response<Schema.ListComposeContentSchemasResponse>>;
  };
  contentGraph: {
    /**
     * **Experimental:** Get the list of content graph instances provisioned for the organization. Use this to discover the `instance_id` of the instance to query, before running a query against it.
     *
     * An organization with no content graph instance of the requested type gets an empty `data` list rather than an error.
     *
     * `GET /content-graphs`
     *
     * @experimental
     */
    listContentGraphs: (
      params: Params.ListContentGraphsParams,
    ) => Promise<Response<Schema.ContentGraphListResponse>>;
    /**
     * **Experimental:** Run a GraphQL query against a content graph instance. Get the `instance_id` from `GET /content-graphs`.
     *
     * Use this to check whether a given asset has synced to the graph, by querying for its identifier and seeing whether the graph returns it.
     *
     * **Reading the response.** A `200` carries the graph's JSON payload (`data`, and `extensions` when present) passed through unchanged. If the graph rejects a well-formed query, the endpoint returns the graph's own `4xx` status with its GraphQL `errors` body (for example `429` when the graph rate-limits). A `502` means the content graph is unavailable or returned a server error, and a `504` means it could not be reached in time — both are transient, so retry. A `500` is a server-side failure on our end and, unlike `502`/`504`, will not be resolved by retrying.
     *
     * `POST /content-graphs/{instance_id}/query`
     *
     * @experimental
     */
    queryContentGraph: (
      params: Params.QueryContentGraphParams,
    ) => Promise<Response<Schema.ContentGraphQueryResponse>>;
  };
  event: {
    /**
     * **Experimental:** Create an event.
     *
     * `POST /events`
     *
     * @experimental
     */
    createEvent: (
      params: Params.CreateEventParams,
    ) => Promise<Response<Schema.EventResponse>>;
    /**
     * **Experimental:** Get an event.
     *
     * `GET /events/{id}`
     *
     * @experimental
     */
    getEvent: (
      params: Params.GetEventParams,
    ) => Promise<Response<Schema.EventResponse>>;
    /**
     * **Experimental:** Get the list of fields of an event.
     *
     * `GET /events/{id}/fields`
     *
     * @experimental
     */
    listEventFields: (
      params: Params.ListEventFieldsParams,
    ) => Promise<Response<Schema.ListEventFieldsResponse>>;
    /**
     * **Experimental:** Get a list of events.
     *
     * `GET /events`
     *
     * @experimental
     */
    listEvents: (
      params: Params.ListEventsParams,
    ) => Promise<Response<Schema.ListEventsResponse>>;
    /**
     * **Experimental:** Update an event.
     *
     * `PATCH /events/{id}`
     *
     * @experimental
     */
    updateEvent: (
      params: Params.UpdateEventParams,
    ) => Promise<Response<Schema.EventResponse>>;
    /**
     * **Experimental:** Replace existing fields of an event.
     *
     * `PUT /events/{id}/fields`
     *
     * @experimental
     */
    updateEventFields: (
      params: Params.UpdateEventFieldsParams,
    ) => Promise<void>;
  };
  field: {
    /**
     * **Experimental:** Add a new field to an Organization.
     *
     * `POST /fields`
     *
     * @experimental
     */
    createField: (
      params: Params.CreateFieldParams,
    ) => Promise<Response<Schema.CreateFieldResponse>>;
    /**
     * **Experimental:** Create choices in a field.
     *
     * `POST /fields/{id}/choices`
     *
     * @experimental
     */
    createFieldChoices: (
      params: Params.CreateFieldChoicesParams,
    ) => Promise<Response<Schema.SettingsFieldChoiceCreateResponse>>;
    /**
     * **Experimental:** Delete a choice from a field. A request that deletes the last active choice of a field fails with a `400` error.
     *
     * `DELETE /fields/{field_id}/choices/{choice_id}`
     *
     * @experimental
     */
    deleteFieldChoice: (
      params: Params.DeleteFieldChoiceParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Get the list of fields of an Organization.
     *
     * `GET /fields`
     *
     * @experimental
     */
    listFields: (
      params: Params.ListFieldsParams,
    ) => Promise<Response<Schema.ListFieldsResponse>>;
    /**
     * **Experimental:** Update a field in an Organization.
     *
     * `PATCH /fields/{id}`
     *
     * @experimental
     */
    updateField: (
      params: Params.UpdateFieldParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Update a choice of a field.
     *
     * `PATCH /fields/{field_id}/choices/{choice_id}`
     *
     * @experimental
     */
    updateFieldChoice: (
      params: Params.UpdateFieldChoiceParams,
    ) => Promise<void>;
  };
  label: {
    /**
     * Get the list of label groups. Label groups are sorted by `name` in ascending order.
     *
     * `GET /label-groups`
     */
    listLabelGroups: (
      params: Params.ListLabelGroupsParams,
    ) => Promise<Response<Schema.ListLabelGroupsResponse>>;
  };
  library: {
    /**
     * **Experimental:** Grant asset access to users or teams
     *
     * `POST /assets/{asset_id}/permissions`
     *
     * @experimental
     */
    addAssetPermissions: (
      params: Params.AddAssetPermissionsParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Grant folder access to users or teams
     *
     * `POST /folders/{id}/permissions`
     *
     * @experimental
     */
    addFolderPermissions: (
      params: Params.AddFolderPermissionsParams,
    ) => Promise<void>;
    /**
     * Create a new asset. Supports only `images`, `videos`, and `raw files`. See [Upload assets](https://docs.developers.optimizely.com/content-marketing-platform/docs/upload-assets) to upload an asset.
     *
     * `POST /assets`
     */
    createAsset: (
      params: Params.CreateAssetParams,
    ) => Promise<Response<Schema.AssetResponse>>;
    /**
     * **Experimental:** Add a new external asset lineage.
     *
     * `POST /assets/{asset_id}/lineages`
     *
     * @experimental
     */
    createAssetLineage: (
      params: Params.CreateAssetLineageParams,
    ) => Promise<Response<Schema.AssetLineageResponse>>;
    /**
     * Add a new version to a library asset. Supports adding versions to only `images`, `videos`, and `raw files` type assets. See [Upload assets](https://docs.developers.optimizely.com/content-marketing-platform/docs/upload-assets) to upload a version to a library asset.
     *
     * `POST /assets/{asset_id}/versions`
     */
    createAssetVersion: (
      params: Params.CreateAssetVersionParams,
    ) => Promise<Response<Schema.LibraryAssetVersionResponse>>;
    /**
     * Generates download URLs of files given file guid.
     *
     * `POST /file-urls`
     */
    createFileUrls: (
      params: Params.CreateFileUrlsParams,
    ) => Promise<Response<Schema.BatchFileUrlResponse>>;
    /**
     * Create a folder. Use the `parent_folder_id` field to create a nested folder.
     *
     * `POST /folders`
     */
    createFolder: (
      params: Params.CreateFolderParams,
    ) => Promise<Response<Schema.FolderResponse>>;
    /**
     * **Experimental:** Creates a structured content.
     *
     * `POST /structured-contents`
     *
     * @experimental
     */
    createStructuredContent: (
      params: Params.CreateStructuredContentParams,
    ) => Promise<Response<Schema.LibraryStructuredContent>>;
    /**
     * **Experimental:** Delete an asset lineage.
     *
     * `DELETE /assets/{asset_id}/lineages/{lineage_id}`
     *
     * @experimental
     */
    deleteAssetLineage: (
      params: Params.DeleteAssetLineageParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Delete a folder.
     *
     * `DELETE /folders/{id}`
     *
     * @experimental
     */
    deleteFolder: (
      params: Params.DeleteFolderParams,
    ) => Promise<void>;
    /**
     * Delete an image
     *
     * `DELETE /images/{id}`
     */
    deleteImage: (
      params: Params.DeleteImageParams,
    ) => Promise<void>;
    /**
     * Delete a raw file
     *
     * `DELETE /raw-files/{id}`
     */
    deleteRawFile: (
      params: Params.DeleteRawFileParams,
    ) => Promise<void>;
    /**
     * Delete a video
     *
     * `DELETE /videos/{id}`
     */
    deleteVideo: (
      params: Params.DeleteVideoParams,
    ) => Promise<void>;
    /**
     * Get an article
     *
     * `GET /articles/{id}`
     */
    getArticle: (
      params: Params.GetArticleParams,
    ) => Promise<Response<Schema.LibraryArticle>>;
    /**
     * **Experimental:** Get a compose content from the library, with the field values of its published version. Returns 404 if the content was never published.
     *
     * `GET /compose-contents/{content_id}`
     *
     * @experimental
     */
    getComposeContent: (
      params: Params.GetComposeContentParams,
    ) => Promise<Response<Schema.LibraryComposeContentResponse>>;
    /**
     * Get a folder
     *
     * `GET /folders/{id}`
     */
    getFolder: (
      params: Params.GetFolderParams,
    ) => Promise<Response<Schema.FolderResponse>>;
    /**
     * Get an image
     *
     * `GET /images/{id}`
     */
    getImage: (
      params: Params.GetImageParams,
    ) => Promise<Response<Schema.LibraryImage>>;
    /**
     * Get a raw file
     *
     * `GET /raw-files/{id}`
     */
    getRawFile: (
      params: Params.GetRawFileParams,
    ) => Promise<Response<Schema.LibraryRawFile>>;
    /**
     * **Experimental:** Get a rendition given its `id`.
     *
     * `GET /renditions/{id}`
     *
     * @experimental
     */
    getRendition: (
      params: Params.GetRenditionParams,
    ) => Promise<Response<Schema.DetailedAssetRenditionResponse>>;
    /**
     * **Experimental:** Get a rendition configuration of an organization given its `id`.
     *
     * `GET /rendition-configs/{id}`
     *
     * @experimental
     */
    getRenditionConfig: (
      params: Params.GetRenditionConfigParams,
    ) => Promise<Response<Schema.RenditionConfigResponse>>;
    /**
     * **Experimental:** Get the structured content.
     *
     * `GET /structured-contents/{id}`
     *
     * @experimental
     */
    getStructuredContent: (
      params: Params.GetStructuredContentParams,
    ) => Promise<Response<Schema.LibraryStructuredContent>>;
    /**
     * Get a video
     *
     * `GET /videos/{id}`
     */
    getVideo: (
      params: Params.GetVideoParams,
    ) => Promise<Response<Schema.LibraryVideo>>;
    /**
     * **Experimental:** Get the list of fields of an asset.
     *
     * `GET /assets/{asset_id}/fields`
     *
     * @experimental
     */
    listAssetFields: (
      params: Params.ListAssetFieldsParams,
    ) => Promise<Response<Schema.ListAssetFieldsResponse>>;
    /**
     * **Experimental:** Get the list of asset lineage.
     *
     * `GET /asset-lineages`
     *
     * @experimental
     */
    listAssetLineages: (
      params: Params.ListAssetLineagesParams,
    ) => Promise<Response<Schema.ListAssetLineagesResponse>>;
    /**
     * **Experimental:** List of entities that have permission to access the asset
     *
     * `GET /assets/{asset_id}/permissions`
     *
     * @experimental
     */
    listAssetPermissions: (
      params: Params.ListAssetPermissionsParams,
    ) => Promise<Response<Schema.AssetPermissionListResponseItem>>;
    /**
     * **Experimental:** Get the renditions of an asset given its `id`.
     *
     * `GET /assets/{asset_id}/renditions`
     *
     * @experimental
     */
    listAssetRenditions: (
      params: Params.ListAssetRenditionsParams,
    ) => Promise<Response<Schema.ListAssetRenditionsResponse>>;
    /**
     * Get the list of assets. Assets are sorted by `modified_at` in descending order.
     * To get assets that are not inside any folder, pass `include_subfolder_assets=false` in the query param.
     *
     * `GET /assets`
     */
    listAssets: (
      params: Params.ListAssetsParams,
    ) => Promise<Response<Schema.ListAssetsResponse>>;
    /**
     * **Experimental:** List of entities that have permission to access the folder
     *
     * `GET /folders/{id}/permissions`
     *
     * @experimental
     */
    listFolderPermissions: (
      params: Params.ListFolderPermissionsParams,
    ) => Promise<Response<Schema.FolderPermissionListResponseItem>>;
    /**
     * Get the list of folders sorted by `modified_at` in descending order.
     *
     * `GET /folders`
     */
    listFolders: (
      params: Params.ListFoldersParams,
    ) => Promise<Response<Schema.ListFoldersResponse>>;
    /**
     * Returns a paginated list of related assets for the specified asset. Only supported for asset types: article, image, video, raw_file, and structured_content.
     *
     * `GET /assets/{asset_id}/related-assets`
     */
    listRelatedAssets: (
      params: Params.ListRelatedAssetsParams,
    ) => Promise<Response<Schema.RelatedAssetsListResponse>>;
    /**
     * **Experimental:** Remove accessor's access from an asset
     *
     * `DELETE /assets/{asset_id}/permissions/{accessor_id}`
     *
     * @experimental
     */
    removeAssetPermission: (
      params: Params.RemoveAssetPermissionParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Remove accessor's access from a folder
     *
     * `DELETE /folders/{id}/permissions/{accessor_id}`
     *
     * @experimental
     */
    removeFolderPermission: (
      params: Params.RemoveFolderPermissionParams,
    ) => Promise<void>;
    /**
     * Replaces all related assets for the specified asset. Only supported for asset types: article, image, video, raw_file, and structured_content.
     *
     * `PUT /assets/{asset_id}/related-assets`
     */
    replaceRelatedAssets: (
      params: Params.ReplaceRelatedAssetsParams,
    ) => Promise<Response<Schema.ReplaceRelatedAssetsResponse>>;
    /**
     * **Experimental:** Update the field value of an asset.
     *
     * `PUT /assets/{asset_id}/fields/{field_id}`
     *
     * @experimental
     */
    updateAssetField: (
      params: Params.UpdateAssetFieldParams,
    ) => Promise<Response<Schema.AssetFieldUpdateResponse>>;
    /**
     * **Experimental:** Replace existing fields of an asset.
     *
     * `PUT /assets/{asset_id}/fields`
     *
     * @experimental
     */
    updateAssetFields: (
      params: Params.UpdateAssetFieldsParams,
    ) => Promise<Response<Schema.UpdateAssetFieldsResponse>>;
    /**
     * **Experimental:** Update accessor's access level and ownership of asset
     *
     * `PATCH /assets/{asset_id}/permissions/{accessor_id}`
     *
     * @experimental
     */
    updateAssetPermission: (
      params: Params.UpdateAssetPermissionParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Update a folder's name and/or parent.
     *
     * `PATCH /folders/{id}`
     *
     * @experimental
     */
    updateFolder: (
      params: Params.UpdateFolderParams,
    ) => Promise<Response<Schema.FolderResponse>>;
    /**
     * **Experimental:** Update accessor's access level and ownership of folder
     *
     * `PATCH /folders/{id}/permissions/{accessor_id}`
     *
     * @experimental
     */
    updateFolderPermission: (
      params: Params.UpdateFolderPermissionParams,
    ) => Promise<void>;
    /**
     * Updates an image
     *
     * `PATCH /images/{id}`
     */
    updateImage: (
      params: Params.UpdateImageParams,
    ) => Promise<Response<Schema.LibraryImage>>;
    /**
     * Updates a raw file
     *
     * `PATCH /raw-files/{id}`
     */
    updateRawFile: (
      params: Params.UpdateRawFileParams,
    ) => Promise<Response<Schema.LibraryRawFile>>;
    /**
     * **Experimental:** Updates a structured content.
     *
     * `PATCH /structured-contents/{id}`
     *
     * @experimental
     */
    updateStructuredContent: (
      params: Params.UpdateStructuredContentParams,
    ) => Promise<Response<Schema.LibraryStructuredContent>>;
    /**
     * Updates a video
     *
     * `PATCH /videos/{id}`
     */
    updateVideo: (
      params: Params.UpdateVideoParams,
    ) => Promise<Response<Schema.LibraryVideo>>;
  };
  milestone: {
    /**
     * **Experimental:** Creates a milestone. Defaults to the organization's campaign if campaign_id is omitted. Tasks are validated against the selected campaign and must belong to it.
     *
     * `POST /milestones`
     *
     * @experimental
     */
    createMilestone: (
      params: Params.CreateMilestoneParams,
    ) => Promise<Response<Schema.MilestoneResponse>>;
    /**
     * **Experimental:** Get a milestone by ID.
     *
     * `GET /milestones/{id}`
     *
     * @experimental
     */
    getMilestone: (
      params: Params.GetMilestoneParams,
    ) => Promise<Response<Schema.MilestoneResponse>>;
    /**
     * **Experimental:** Get a list of milestones.
     *
     * `GET /milestones`
     *
     * @experimental
     */
    listMilestones: (
      params: Params.ListMilestonesParams,
    ) => Promise<Response<Schema.ListMilestonesResponse>>;
    /**
     * **Experimental:** Updates a milestone. All fields are optional. Only provided fields will be updated. Note: If tasks array is empty, it will remove all task associations for that milestone.
     *
     * `PATCH /milestones/{id}`
     *
     * @experimental
     */
    updateMilestone: (
      params: Params.UpdateMilestoneParams,
    ) => Promise<Response<Schema.MilestoneResponse>>;
  };
  publishing: {
    /**
     * Create asset metadata in bulk.
     *
     * `POST /publishing-events/{publishing_event_id}/publishing-metadata`
     */
    bulkCreatePublishingEventMetadata: (
      params: Params.BulkCreatePublishingEventMetadataParams,
    ) => Promise<Response<Schema.PublishingEventMetadataBulkCreateResponse>>;
    /**
     * Post a progress update describing what is happening while a publishing event is being processed, so that CMP can show it to the user.
     *
     * `POST /publishing-events/{publishing_event_id}/progress-updates`
     */
    createPublishingEventProgressUpdate: (
      params: Params.CreatePublishingEventProgressUpdateParams,
    ) => Promise<void>;
    /**
     * Get the publishing event by ID
     *
     * `GET /publishing-events/{publishing_event_id}`
     */
    getPublishingEvent: (
      params: Params.GetPublishingEventParams,
    ) => Promise<Response<Schema.PublishingEventResponse>>;
    /**
     * Get publishing metadata.
     *
     * `GET /publishing-events/{publishing_event_id}/assets/{asset_id}/publishing-metadata/{publishing_metadata_id}`
     */
    getPublishingEventAssetMetadata: (
      params: Params.GetPublishingEventAssetMetadataParams,
    ) => Promise<Response<Schema.PublishingEventMetadataResponse>>;
    /**
     * **Experimental:** Get the list of publishing channels available in the organization. Use this to populate a channel picker before creating a publishing intent for a task.
     *
     * `GET /publishing-channels`
     *
     * @experimental
     */
    listPublishingChannels: (
      params: Params.ListPublishingChannelsParams,
    ) => Promise<Response<Schema.PublishingChannelListResponse>>;
    /**
     * Get the list of publishing metadata for each asset of a publishing event.
     *
     * `GET /publishing-events/{publishing_event_id}/publishing-metadata`
     */
    listPublishingEventMetadata: (
      params: Params.ListPublishingEventMetadataParams,
    ) => Promise<Response<Schema.PublishingEventMetadataListResponse>>;
    /**
     * Get the progress updates posted for a publishing event, newest first.
     *
     * `GET /publishing-events/{publishing_event_id}/progress-updates`
     */
    listPublishingEventProgressUpdates: (
      params: Params.ListPublishingEventProgressUpdatesParams,
    ) => Promise<Response<Schema.PublishingEventProgressUpdateListResponse>>;
  };
  settings: {
    /**
     * **Experimental:** Get settings.
     *
     * `GET /settings`
     *
     * @experimental
     */
    getSettings: (
      params: Params.GetSettingsParams,
    ) => Promise<Response<Schema.Settings>>;
    /**
     * **Experimental:** Create or update settings.
     * ## Import behavior:
     * - Label:
     *     - If a label-group with the same name exists, the label-group is updated.
     *       - Labels are merged.
     *       - If a label with the same name exists, it is overwritten.
     *     - If no label-group with the same name exists, a new label-group is created.
     * - Custom Fields:
     *     - If a custom field with the same name exists, the custom field is updated and its choices are merged.
     *     - If no custom field with the same name exists, a new custom field will be created.
     * - Workflows:
     *     - If the query param overwrite_workflows=true the existing workflows are overwritten.
     *       Otherwise, a new workflow will be created where the prefix `Copy of` is added to the name of the workflow.
     * - Webhooks:
     *     - If a webhook with the same name exists, the webhook is updated and its events are merged.
     *     - If multiple webhooks with the same name exist, a new webhook is created.
     *     - If no webhook with the same name exists, a new webhook is created.
     * - Apps:
     *     - If an app with the same name exists, the app is updated and its authorization callback URLs are merged.
     *     - If multiple apps with the same name exist, a new app is created.
     *     - If no app with the same name exists, a new app is created.
     * - Templates:
     *     - If a template with the same name exists, the template is updated.
     *     - If multiple templates with the same name exist, a new template is created.
     *     - If no template with the same name exists, a new template is created.
     * - Routing Rules:
     *     - If one single routing rule with the same name exists, the routing rule is updated.
     *     - If multiple routing rules with the same name exist, a new routing rule is created.
     *     - If no routing rule with the same name exists, a new routing rule is created.
     *
     * `POST /settings`
     *
     * @experimental
     */
    updateSettings: (
      params: Params.UpdateSettingsParams,
    ) => Promise<Response<Schema.SettingsUpdateResponse>>;
  };
  structuredContent: {
    /**
     * **Experimental:** Acknowledge content preview. Content preview can be acknowledged only once. So make sure you are acknowledging only the content previews targeted for your integration. Otherwise it will stall acknowledgment from other integrations.
     *
     * `POST /structured-content/contents/{content_id}/versions/{version_id}/previews/{preview_id}/acknowledge`
     *
     * @experimental
     */
    acknowledgeSCContentPreview: (
      params: Params.AcknowledgeSCContentPreviewParams,
    ) => Promise<Response<unknown>>;
    /**
     * **Experimental:** Complete content preview.
     *
     * `POST /structured-content/contents/{content_id}/versions/{version_id}/previews/{preview_id}/complete`
     *
     * @experimental
     */
    completeSCContentPreview: (
      params: Params.CompleteSCContentPreviewParams,
    ) => Promise<Response<unknown>>;
    /**
     * **Experimental:** Create content type.
     *
     * `POST /structured-content/content-types`
     *
     * @experimental
     */
    createSCContentType: (
      params: Params.CreateSCContentTypeParams,
    ) => Promise<Response<Schema.SCContentTypeCreateResponse>>;
    /**
     * **Experimental:** Create a new managed migration job.
     *
     * `POST /structured-content/content-types/{content_type_id}/managed-migrations`
     *
     * @experimental
     */
    createSCContentTypeManagedMigration: (
      params: Params.CreateSCContentTypeManagedMigrationParams,
    ) => Promise<Response<Schema.CreateSCContentTypeManagedMigrationResponse>>;
    /**
     * **Experimental:** Add Content Type Version.
     *
     * `POST /structured-content/content-types/{content_type_id}/versions`
     *
     * @experimental
     */
    createSCContentTypeVersion: (
      params: Params.CreateSCContentTypeVersionParams,
    ) => Promise<Response<Schema.SCContentTypeCreateResponse>>;
    /**
     * **Experimental:** Delete a managed migration job with not_started status.
     *
     * `DELETE /structured-content/content-types/{content_type_id}/managed-migrations/{job_id}`
     *
     * @experimental
     */
    deleteSCContentTypeManagedMigration: (
      params: Params.DeleteSCContentTypeManagedMigrationParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Get content type.
     *
     * `GET /structured-content/content-types/{content_type_id}`
     *
     * @experimental
     */
    getSCContentType: (
      params: Params.GetSCContentTypeParams,
    ) => Promise<Response<Schema.SCContentType>>;
    /**
     * **Experimental:** Get details of a specific managed migration job.
     *
     * `GET /structured-content/content-types/{content_type_id}/managed-migrations/{job_id}`
     *
     * @experimental
     */
    getSCContentTypeManagedMigration: (
      params: Params.GetSCContentTypeManagedMigrationParams,
    ) => Promise<Response<Schema.SCContentTypeManagedMigrationResponse>>;
    /**
     * **Experimental:** Get content type version.
     *
     * `GET /structured-content/content-types/{content_type_id}/versions/{version_id}`
     *
     * @experimental
     */
    getSCContentTypeVersion: (
      params: Params.GetSCContentTypeVersionParams,
    ) => Promise<Response<Schema.SCContentTypeVersion>>;
    /**
     * **Experimental:** Retrieves a list of managed migration jobs for a specific content type.
     *
     * `GET /structured-content/content-types/{content_type_id}/managed-migrations`
     *
     * @experimental
     */
    listSCContentTypeManagedMigrations: (
      params: Params.ListSCContentTypeManagedMigrationsParams,
    ) => Promise<Response<Schema.SCContentTypeManagedMigrationResponse[]>>;
    /**
     * **Experimental:** Get content types.
     *
     * `GET /structured-content/content-types`
     *
     * @experimental
     */
    listSCContentTypes: (
      params: Params.ListSCContentTypesParams,
    ) => Promise<Response<Schema.BaseContentTypeModel[]>>;
    /**
     * **Experimental:** Get content type versions.
     *
     * `GET /structured-content/content-types/{content_type_id}/versions`
     *
     * @experimental
     */
    listSCContentTypeVersions: (
      params: Params.ListSCContentTypeVersionsParams,
    ) => Promise<Response<Schema.BaseContentTypeVersionModel[]>>;
    /**
     * Migrate content to a specific content type version. **Experimental:**
     *
     * `POST /structured-content/contents/{content_id}/migration`
     *
     * @experimental
     */
    migrateSCContent: (
      params: Params.MigrateSCContentParams,
    ) => Promise<Response<Schema.MigrateSCContentResponse>>;
    /**
     * **Experimental:** Start managed migration job.
     *
     * `POST /structured-content/content-types/{content_type_id}/managed-migrations/{job_id}/start`
     *
     * @experimental
     */
    startSCContentTypeManagedMigration: (
      params: Params.StartSCContentTypeManagedMigrationParams,
    ) => Promise<Response<Schema.SCContentTypeManagedMigrationStartResponse>>;
    /**
     * **Experimental:** Update content type.
     *
     * `POST /structured-content/content-types/{content_type_id}`
     *
     * @experimental
     */
    updateSCContentType: (
      params: Params.UpdateSCContentTypeParams,
    ) => Promise<Response<Schema.SCContentTypeUpdateResponse>>;
    /**
     * **Experimental:** Update a managed migration job.
     *
     * `PATCH /structured-content/content-types/{content_type_id}/managed-migrations/{job_id}`
     *
     * @experimental
     */
    updateSCContentTypeManagedMigration: (
      params: Params.UpdateSCContentTypeManagedMigrationParams,
    ) => Promise<Response<Schema.UpdateSCContentTypeManagedMigrationResponse>>;
    /**
     * **Experimental:** Check managed migration possible or not.
     *
     * `POST /structured-content/content-types/{content_type_id}/managed-migrations/validate`
     *
     * @experimental
     */
    validateSCContentTypeManagedMigration: (
      params: Params.ValidateSCContentTypeManagedMigrationParams,
    ) => Promise<Response<Schema.ValidateSCContentTypeManagedMigrationResponse>>;
  };
  task: {
    /**
     * This API allows you to add an asset to a task. There currently two mechanisms to add an asset - either by uploading an asset first and then calling this API (for only `images`, `videos`, and `raw files`), or by adding an asset from the library. The 'type' parameter in the request body will determine the mechanism used to add the asset. See [Upload assets](https://docs.developers.optimizely.com/content-marketing-platform/docs/upload-assets) to upload an asset.
     *
     * `POST /tasks/{id}/assets`
     */
    addAssetToTask: (
      params: Params.AddAssetToTaskParams,
    ) => Promise<Response<Schema.TaskAssetResponse>>;
    /**
     * **Experimental:** Post a comment on a task.
     *
     * `POST /tasks/{task_id}/comments`
     *
     * @experimental
     */
    addCommentToTask: (
      params: Params.AddCommentToTaskParams,
    ) => Promise<Response<Schema.TaskCommentResponse>>;
    /**
     * Add a comment to the latest version of a task asset. Supports adding comments to only **images**, **videos** and **raw files** type assets.
     *
     * `POST /tasks/{task_id}/assets/{asset_id}/comments`
     */
    addCommentToTaskAsset: (
      params: Params.AddCommentToTaskAssetParams,
    ) => Promise<Response<Schema.TaskAssetCommentResponse>>;
    /**
     * Create a task substep comment
     *
     * `POST /tasks/{task_id}/steps/{step_id}/sub-steps/{sub_step_id}/comments`
     */
    addCommentToTaskSubStep: (
      params: Params.AddCommentToTaskSubStepParams,
    ) => Promise<Response<Schema.TaskSubStepCommentResponse>>;
    /**
     * Add a new draft to a task asset. You can add a draft to only `images`, `videos`, and `raw files` type task assets. See [Upload assets](https://docs.developers.optimizely.com/content-marketing-platform/docs/upload-assets) to upload an asset draft.
     *
     * `POST /tasks/{task_id}/assets/{asset_id}/drafts`
     */
    addDraftToTaskAsset: (
      params: Params.AddDraftToTaskAssetParams,
    ) => Promise<Response<Schema.TaskAssetDraftResponse>>;
    /**
     * **Experimental:** Add a field to a task.
     *
     * `POST /tasks/{task_id}/fields`
     *
     * @experimental
     */
    addFieldToTask: (
      params: Params.AddFieldToTaskParams,
    ) => Promise<Response<Schema.ObjectFieldCreateResponse>>;
    /**
     * **Experimental:** Add a new structured content to task
     *
     * `POST /tasks/{task_id}/structured-contents`
     *
     * @experimental
     */
    addStructuredContentToTask: (
      params: Params.AddStructuredContentToTaskParams,
    ) => Promise<Response<Schema.TaskStructuredContentResponse>>;
    /**
     * **Experimental:** Adds a URL to a task.
     *
     * `POST /tasks/{task_id}/urls`
     *
     * @experimental
     */
    addUrlToTask: (
      params: Params.AddUrlToTaskParams,
    ) => Promise<Response<Schema.TaskUrlResponse>>;
    /**
     * **Experimental:** Create a task
     *
     * `POST /tasks`
     *
     * @experimental
     */
    createTask: (
      params: Params.CreateTaskParams,
    ) => Promise<Response<Schema.TaskResponse>>;
    /**
     * **Experimental:** Create a compose content in a task with the status `draft`. Fields that have a `default_value` in the content schema start with it, for the default locale; other fields have no value. Returns 403 if Compose is not enabled for the organization, and 422 if the task is completed or archived.
     *
     * `POST /tasks/{task_id}/compose-contents`
     *
     * @experimental
     */
    createTaskComposeContent: (
      params: Params.CreateTaskComposeContentParams,
    ) => Promise<Response<Schema.TaskComposeContentResponse>>;
    /**
     * **Experimental:** Create a publishing intent for a task on the specified publishing channel.
     *
     * `POST /tasks/{task_id}/publishing-intents`
     *
     * @experimental
     */
    createTaskPublishingIntent: (
      params: Params.CreateTaskPublishingIntentParams,
    ) => Promise<Response<Schema.TaskPublishingIntentResponse>>;
    /**
     * **Experimental:** Create structured content draft using a task.
     *
     * `POST /tasks/{task_id}/structured-contents/{content_id}/drafts`
     *
     * @experimental
     */
    createTaskStructuredContentDraft: (
      params: Params.CreateTaskStructuredContentDraftParams,
    ) => Promise<Response<Record<string, unknown>>>;
    /**
     * **Experimental:** Add a preview URL to the latest version of a structured content in a task. The task must be neither archived nor completed.
     *
     * `POST /tasks/{task_id}/structured-contents/{content_id}/previews`
     *
     * @experimental
     */
    createTaskStructuredContentPreview: (
      params: Params.CreateTaskStructuredContentPreviewParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Remove a compose content from a task. The content is not deleted from Compose, and references to it from other content are not checked. Returns 422 if the task is completed or archived.
     *
     * `DELETE /tasks/{task_id}/compose-contents/{content_id}`
     *
     * @experimental
     */
    deleteTaskComposeContent: (
      params: Params.DeleteTaskComposeContentParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Delete a structured content from task
     *
     * `DELETE /tasks/{task_id}/structured-contents/{content_id}`
     *
     * @experimental
     */
    deleteTaskStructuredContent: (
      params: Params.DeleteTaskStructuredContentParams,
    ) => Promise<void>;
    /**
     * Delete a task substep comment
     *
     * `DELETE /tasks/{task_id}/steps/{step_id}/sub-steps/{sub_step_id}/comments/{comment_id}`
     */
    deleteTaskSubStepComment: (
      params: Params.DeleteTaskSubStepCommentParams,
    ) => Promise<void>;
    /**
     * Get a task
     *
     * `GET /tasks/{id}`
     */
    getTask: (
      params: Params.GetTaskParams,
    ) => Promise<Response<Schema.TaskResponse>>;
    /**
     * Get an article associated with the task identified by `task_id`.
     *
     * `GET /tasks/{task_id}/articles/{article_id}`
     */
    getTaskArticle: (
      params: Params.GetTaskArticleParams,
    ) => Promise<Response<Schema.TaskArticle>>;
    /**
     * Get brief of the task
     *
     * `GET /tasks/{id}/brief`
     */
    getTaskBrief: (
      params: Params.GetTaskBriefParams,
    ) => Promise<Response<Schema.TaskBriefResponse>>;
    /**
     * **Experimental:** Get a compose content of a task, with its current (draft) field values. Reference and embedded schema fields are returned as links only. An embedded child content can also be fetched by its own id when its parent content belongs to the task.
     *
     * `GET /tasks/{task_id}/compose-contents/{content_id}`
     *
     * @experimental
     */
    getTaskComposeContent: (
      params: Params.GetTaskComposeContentParams,
    ) => Promise<Response<Schema.TaskComposeContentResponse>>;
    /**
     * Get a custom field of a task
     *
     * `GET /tasks/{task_id}/custom-fields/{custom_field_id}`
     */
    getTaskCustomField: (
      params: Params.GetTaskCustomFieldParams,
    ) => Promise<Response<Schema.TaskCustomField>>;
    /**
     * Get an image associated with the task identified by `task_id`.
     *
     * `GET /tasks/{task_id}/images/{image_id}`
     */
    getTaskImage: (
      params: Params.GetTaskImageParams,
    ) => Promise<Response<Schema.TaskImage>>;
    /**
     * Get a raw file associated with the task identified by `task_id`.
     *
     * `GET /tasks/{task_id}/raw-files/{raw_file_id}`
     */
    getTaskRawFile: (
      params: Params.GetTaskRawFileParams,
    ) => Promise<Response<Schema.TaskRawFile>>;
    /**
     * **Experimental:** Get a task structured content by its guid.
     *
     * `GET /tasks/{task_id}/structured-contents/{content_id}`
     *
     * @experimental
     */
    getTaskStructuredContent: (
      params: Params.GetTaskStructuredContentParams,
    ) => Promise<Response<Schema.TaskStructuredContentResponse>>;
    /**
     * Get the substep of a task
     *
     * `GET /tasks/{task_id}/steps/{step_id}/sub-steps/{sub_step_id}`
     */
    getTaskSubStep: (
      params: Params.GetTaskSubStepParams,
    ) => Promise<Response<Schema.TaskSubStep>>;
    /**
     * Get a task substep comment
     *
     * `GET /tasks/{task_id}/steps/{step_id}/sub-steps/{sub_step_id}/comments/{comment_id}`
     */
    getTaskSubStepComment: (
      params: Params.GetTaskSubStepCommentParams,
    ) => Promise<Response<Schema.TaskSubStepCommentResponse>>;
    /**
     * Get the external work information of a task external substep
     *
     * `GET /tasks/{task_id}/steps/{step_id}/sub-steps/{sub_step_id}/external-work`
     */
    getTaskSubStepExternalWork: (
      params: Params.GetTaskSubStepExternalWorkParams,
    ) => Promise<Response<Schema.TaskExternalWorkResponse>>;
    /**
     * Get a video associated with the task identified by task_id
     *
     * `GET /tasks/{task_id}/videos/{video_id}`
     */
    getTaskVideo: (
      params: Params.GetTaskVideoParams,
    ) => Promise<Response<Schema.TaskVideo>>;
    /**
     * List all the comments for the latest version of a task asset.
     *
     * `GET /tasks/{task_id}/assets/{asset_id}/comments`
     */
    listTaskAssetComments: (
      params: Params.ListTaskAssetCommentsParams,
    ) => Promise<Response<Schema.ListTaskAssetCommentsResponse>>;
    /**
     * **Experimental:** Get the list of drafts on an asset of a task.
     *
     * `GET /tasks/{task_id}/assets/{asset_id}/drafts`
     *
     * @experimental
     */
    listTaskAssetDrafts: (
      params: Params.ListTaskAssetDraftsParams,
    ) => Promise<Response<Schema.ListTaskAssetDraftsResponse>>;
    /**
     * **Experimental:** List all the fields of a task asset.
     *
     * `GET /tasks/{task_id}/assets/{asset_id}/fields`
     *
     * @experimental
     */
    listTaskAssetFields: (
      params: Params.ListTaskAssetFieldsParams,
    ) => Promise<Response<Schema.ListTaskAssetFieldsResponse>>;
    /**
     * Get the list of the assets or contents of a task
     *
     * `GET /tasks/{id}/assets`
     */
    listTaskAssets: (
      params: Params.ListTaskAssetsParams,
    ) => Promise<Response<Schema.ListTaskAssetsResponse>>;
    /**
     * Get the list of the attachments of a task
     *
     * `GET /tasks/{id}/attachments`
     */
    listTaskAttachments: (
      params: Params.ListTaskAttachmentsParams,
    ) => Promise<Response<Schema.ListTaskAttachmentsResponse>>;
    /**
     * Get the list of the choices of a custom field in a task.
     *
     * `GET /tasks/{task_id}/custom-fields/{custom_field_id}/choices`
     */
    listTaskCustomFieldChoices: (
      params: Params.ListTaskCustomFieldChoicesParams,
    ) => Promise<Response<Schema.ListTaskCustomFieldChoicesResponse>>;
    /**
     * Get the list of custom fields added to a task.
     *
     * `GET /tasks/{id}/custom-fields`
     */
    listTaskCustomFields: (
      params: Params.ListTaskCustomFieldsParams,
    ) => Promise<Response<Schema.ListTaskCustomFieldsResponse>>;
    /**
     * **Experimental:** Get the list of fields of a task.
     *
     * `GET /tasks/{task_id}/fields`
     *
     * @experimental
     */
    listTaskFields: (
      params: Params.ListTaskFieldsParams,
    ) => Promise<Response<Schema.ListTaskFieldsResponse>>;
    /**
     * **Experimental:** Get a list of tasks.
     *
     * Pick one style of date filter per request. Either use `start_date` and `due_date`, or use the `__from` and `__to` filters. A request that mixes the two styles returns a `400` error.
     *
     * `GET /tasks`
     *
     * @experimental
     */
    listTasks: (
      params: Params.ListTasksParams,
    ) => Promise<Response<Schema.ListTasksResponse>>;
    /**
     * **Experimental:** Get the structured contents of a task, including their latest field values, in one call. Each item has the same shape as [GET /tasks/{task_id}/structured-contents/{content_id}](#operation/getTaskStructuredContent).
     *
     * `GET /tasks/{task_id}/structured-contents`
     *
     * @experimental
     */
    listTaskStructuredContents: (
      params: Params.ListTaskStructuredContentsParams,
    ) => Promise<Response<Schema.ListTaskStructuredContentsResponse>>;
    /**
     * **Experimental:** Get the list of versions of a task structured content, newest first. These are the versions that CMP lists for the content.
     *
     * `GET /tasks/{task_id}/structured-contents/{content_id}/versions`
     *
     * @experimental
     */
    listTaskStructuredContentVersions: (
      params: Params.ListTaskStructuredContentVersionsParams,
    ) => Promise<Response<Schema.TaskStructuredContentVersionListResponse>>;
    /**
     * Get the list of the comments of a task substep
     *
     * `GET /tasks/{task_id}/steps/{step_id}/sub-steps/{sub_step_id}/comments`
     */
    listTaskSubStepComments: (
      params: Params.ListTaskSubStepCommentsParams,
    ) => Promise<Response<Schema.ListTaskSubStepCommentsResponse>>;
    /**
     * **Experimental:** Get the list of fields of a substep of a task.
     *
     * `GET /tasks/{task_id}/steps/{step_id}/sub-steps/{sub_step_id}/fields`
     *
     * @experimental
     */
    listTaskSubStepFields: (
      params: Params.ListTaskSubStepFieldsParams,
    ) => Promise<Response<Schema.ListTaskSubStepFieldsResponse>>;
    /**
     * **Experimental:** Remove a field of a task.
     *
     * `DELETE /tasks/{task_id}/fields/{field_id}`
     *
     * @experimental
     */
    removeTaskField: (
      params: Params.RemoveTaskFieldParams,
    ) => Promise<void>;
    /**
     * Update a task.
     *
     * When `due_at` moves the task and other tasks depend on it, set `dependent_tasks` to choose whether those tasks keep their dates or shift with this task. Without it, the request is rejected with `409` listing the dependent tasks, and no changes are made.
     *
     * `PATCH /tasks/{id}`
     */
    updateTask: (
      params: Params.UpdateTaskParams,
    ) => Promise<Response<Schema.TaskResponse>>;
    /**
     * **Experimental:** Replace fields of an asset in a task.
     *
     * `PUT /tasks/{task_id}/assets/{asset_id}/fields`
     *
     * @experimental
     */
    updateTaskAssetFields: (
      params: Params.UpdateTaskAssetFieldsParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Update the field values of a compose content of a task. The given fields are merged into the existing fields. Field values are checked against the content schema structure; value rules (`validations`) are not checked on update. Returns 422 if the task is completed or archived.
     *
     * `PATCH /tasks/{task_id}/compose-contents/{content_id}`
     *
     * @experimental
     */
    updateTaskComposeContent: (
      params: Params.UpdateTaskComposeContentParams,
    ) => Promise<Response<Schema.TaskComposeContentResponse>>;
    /**
     * Update a custom field of a task.
     * You can update the following types:  `text_field`, `multi_line_text_field`, `checkboxes`, `dropdown`, `multi_select_dropdown`, `multiple_choice`, `date_field`, `rich_text_field`
     *
     * `PATCH /tasks/{task_id}/custom-fields/{custom_field_id}`
     */
    updateTaskCustomField: (
      params: Params.UpdateTaskCustomFieldParams,
    ) => Promise<Response<Schema.TaskCustomField>>;
    /**
     * **Experimental:** Update a field of a task.
     *
     * `PUT /tasks/{task_id}/fields/{field_id}`
     *
     * @experimental
     */
    updateTaskField: (
      params: Params.UpdateTaskFieldParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Update structured content using a task.
     *
     * `PATCH /tasks/{task_id}/structured-contents/{content_id}`
     *
     * @experimental
     */
    updateTaskStructuredContent: (
      params: Params.UpdateTaskStructuredContentParams,
    ) => Promise<Response<Schema.TaskStructuredContentResponse>>;
    /**
     * Update a substep of a step in a task
     *
     * `PATCH /tasks/{task_id}/steps/{step_id}/sub-steps/{sub_step_id}`
     */
    updateTaskSubStep: (
      params: Params.UpdateTaskSubStepParams,
    ) => Promise<Response<Schema.TaskSubStep>>;
    /**
     * Update a task substep comment
     *
     * `PATCH /tasks/{task_id}/steps/{step_id}/sub-steps/{sub_step_id}/comments/{comment_id}`
     */
    updateTaskSubStepComment: (
      params: Params.UpdateTaskSubStepCommentParams,
    ) => Promise<Response<Schema.TaskSubStepCommentResponse>>;
    /**
     * Update the external work information of a task external substep
     *
     * `PATCH /tasks/{task_id}/steps/{step_id}/sub-steps/{sub_step_id}/external-work`
     */
    updateTaskSubStepExternalWork: (
      params: Params.UpdateTaskSubStepExternalWorkParams,
    ) => Promise<Response<Schema.TaskExternalWorkResponse>>;
  };
  taskStep: {
    /**
     * **Experimental:** Update a step in a task
     *
     * `PATCH /tasks/{task_id}/steps/{step_id}`
     *
     * @experimental
     */
    updateTaskStep: (
      params: Params.UpdateTaskStepParams,
    ) => Promise<Response<Schema.TaskStep>>;
  };
  team: {
    /**
     * **Experimental:** Get a team.
     *
     * `GET /teams/{id}`
     *
     * @experimental
     */
    getTeam: (
      params: Params.GetTeamParams,
    ) => Promise<Response<Schema.TeamWithUsers>>;
    /**
     * **Experimental:** Get a list of teams.
     *
     * `GET /teams`
     *
     * @experimental
     */
    listTeams: (
      params: Params.ListTeamsParams,
    ) => Promise<Response<Schema.ListTeamsResponse>>;
  };
  template: {
    /**
     * **Experimental:** Get a template by ID.
     *
     * The response shape depends on `version`. A version 1 (classic) template
     * returns its answer fields. A version 2 (Form Builder) template returns every
     * node of the form in stored order, including the title, sections and
     * instructions, its logic rules, and the connections between nodes in
     * `unconfigured_edges`.
     *
     * To find the questions a version 2 form asks, walk it the way the app does:
     *
     * 1. Start at the node with `type: title`.
     * 2. Run the node's logic rules. In each rule, take the first condition whose
     *    clauses hold (`and` binds tighter than `or`). The condition with no
     *    clauses is the "else" condition and always comes last. A clause sees
     *    only the answers of fields the walk has reached or shown and not
     *    hidden; any other answer counts as empty. Reaching one copy of a field
     *    reaches all of its copies.
     * 3. Apply the actions of the chosen conditions. `show_field` also asks the
     *    target node, but the walk doesn't move there or read its rules.
     *    `hide_field` takes the target node out of the questions for the whole
     *    walk, even when the walk passed it earlier; the walk still passes
     *    through a hidden node. `show_values` and `hide_values` narrow the
     *    choices of the target node.
     * 4. Unless the node is hidden, the walk stops here when the node is
     *    required, has no answer yet, has more than one way out (see step 5),
     *    and its own rules test its answer.
     * 5. Pick the next node. The first `jump_to` that fires wins, and a jump to
     *    `end_of_form` ends the form. Otherwise, collect the ways out: the
     *    distinct target nodes of the node's `unconfigured_edges` and of all its
     *    `jump_to` actions, fired or not, leaving out `end_of_form`. With none,
     *    the form ends. With one that a connection reaches, go there; with one
     *    that only an unfired jump reaches, the form ends. With more than one,
     *    the walk stops.
     * 6. Repeat from step 2. The form ends when the walk comes back to a node it
     *    already passed.
     *
     * A section node leads to its first member, the one no other member connects
     * to, and the section's own connections leave from its last member. An empty
     * section passes straight through. Hiding a section hides its members;
     * showing one shows only its heading. A repeatable section is walked once for
     * each response. Copies of a field share the same `identifier` and one
     * answer. To answer the title in a create request, send the identifier
     * `title` with the type `text`.
     *
     * `GET /templates/{template_id}`
     *
     * @experimental
     */
    getTemplate: (
      params: Params.GetTemplateParams,
    ) => Promise<Response<Schema.TemplateResponse | Schema.TemplateV2Response>>;
    /**
     * **Experimental:** Get a list of templates.
     *
     * `GET /templates`
     *
     * @experimental
     */
    listTemplates: (
      params: Params.ListTemplatesParams,
    ) => Promise<Response<Schema.TemplateListResponse>>;
  };
  uploader: {
    /**
     * **Experimental:** Initiate completion of a multipart upload after all parts have been uploaded
     *
     * `POST /multipart-uploads/{id}/complete`
     *
     * @experimental
     */
    completeMultipartUpload: (
      params: Params.CompleteMultipartUploadParams,
    ) => Promise<Response<Schema.CompleteMultipartUploadResponse>>;
    /**
     * **Experimental:** Create pre-signed URLs for multipart upload of large files
     *
     * `POST /multipart-uploads`
     *
     * @experimental
     */
    createMultipartUpload: (
      params: Params.CreateMultipartUploadParams,
    ) => Promise<Response<Schema.CreateMultipartUploadResponse>>;
    /**
     * **Experimental:** Retrieve the current status of a multipart upload
     *
     * `GET /multipart-uploads/{id}/status`
     *
     * @experimental
     */
    getMultipartUploadStatus: (
      params: Params.GetMultipartUploadStatusParams,
    ) => Promise<Response<Schema.GetMultipartUploadStatusResponse>>;
    /**
     * Get a presigned URL and related meta fields to upload a file. **The validity time for this URL is 60 minutes**.
     *
     * `GET /upload-url`
     */
    getUploadUrl: (
      params: Params.GetUploadUrlParams,
    ) => Promise<Response<Schema.GetUploadUrlResponse>>;
  };
  user: {
    /**
     * Find a user by email address
     *
     * `GET /users`
     */
    findUserByEmail: (
      params: Params.FindUserByEmailParams,
    ) => Promise<void>;
    /**
     * Get a user
     *
     * `GET /users/{id}`
     */
    getUser: (
      params: Params.GetUserParams,
    ) => Promise<Response<Schema.UserResponse>>;
    /**
     * Get list of users.
     *
     * `GET /userlist`
     */
    listUsers: (
      params: Params.ListUsersParams,
    ) => Promise<Response<Schema.UserListResponse>>;
  };
  workflow: {
    /**
     * **Experimental:** Get a workflow by ID.
     *
     * `GET /workflows/{workflow_id}`
     *
     * @experimental
     */
    getWorkflow: (
      params: Params.GetWorkflowParams,
    ) => Promise<Response<Schema.WorkflowResponse>>;
    /**
     * **Experimental:** Get a list of workflows.
     *
     * `GET /workflows`
     *
     * @experimental
     */
    listWorkflows: (
      params: Params.ListWorkflowsParams,
    ) => Promise<Response<Schema.ListWorkflowsResponse>>;
  };
  workRequest: {
    /**
     * **Experimental:** Create attachments for a work request.
     *
     * On a work request with a version 2 (Form Builder) template, the request is
     * checked against the template's logic rules, the same way the app checks
     * it.
     *
     * - **You can only add a file to a field that the logic rules show.** For
     *   example, a rule hides `attachment` when `channel` is `Email`. While
     *   `channel` is `Email`, adding an attachment returns `400`, and the file is not
     *   saved.
     * - **The whole work request is checked, not only the file.** If a required
     *   field that the rules show has no answer, the request returns `400`, and
     *   the file is not saved. Dates that are already saved are not checked
     *   again.
     * - **Answers to fields that the rules hide are cleared** when the work
     *   request is saved.
     * - Templates with a repeatable section are not checked against logic rules.
     *
     * `POST /work-requests/{id}/attachments`
     *
     * @experimental
     */
    addAttachmentToWorkRequest: (
      params: Params.AddAttachmentToWorkRequestParams,
    ) => Promise<Response<Schema.AttachmentResponse>>;
    /**
     * **Experimental:** Post a comment on a work request.
     *
     * `POST /work-requests/{id}/comments`
     *
     * @experimental
     */
    addCommentToWorkRequest: (
      params: Params.AddCommentToWorkRequestParams,
    ) => Promise<Response<Schema.WorkRequestCommentResponse>>;
    /**
     * **Experimental:** Create a new campaign from a work request.
     *
     * `POST /work-requests/{id}/campaigns`
     *
     * @experimental
     */
    createCampaignFromWorkRequest: (
      params: Params.CreateCampaignFromWorkRequestParams,
    ) => Promise<Response<Schema.WorkRequestCampaignResponse>>;
    /**
     * **Experimental:** Create a new task from a work request.
     *
     * `POST /work-requests/{id}/tasks`
     *
     * @experimental
     */
    createTaskFromWorkRequest: (
      params: Params.CreateTaskFromWorkRequestParams,
    ) => Promise<Response<Schema.WorkRequestTaskResponse>>;
    /**
     * **Experimental:** Create a work request.
     *
     * On a version 2 (Form Builder) template, the request is checked against the
     * template's logic rules, the same way the app checks it. Read the rules from
     * `GET /templates/{template_id}`.
     *
     * - **Answer the questions that the template's logic rules show.**
     * - **Answers to questions that the logic rules hide are saved with
     *   `values: []`.** For example, a rule hides `email_list` when `channel` is
     *   `Social`. If you send the choice id of `Social` for `channel`,
     *   `email_list` is saved with `values: []`.
     * - Files sent for a hidden file question are not uploaded. A brief file is
     *   the exception: as in the app, it is saved even when the logic rules hide
     *   the brief.
     * - **Send each field once,** also when the template shows it more than once.
     *   Copies of a field share one answer.
     * - Send the title as the form field `title` with the type `text`. Don't send
     *   sections or instructions.
     * - Dates are checked in UTC.
     * - Templates with a repeatable section or without a title field return
     *   `422`.
     *
     * A version 2 create returns `400` when an answer fails a check. Messages
     * include:
     *
     * - `Title is required`
     * - ` is required`, for a required question that the logic rules
     *   show and that has no answer
     * - `Due date cannot be in the past`, `End date cannot be in the past`
     * - `Due date cannot be less than start date`, `End date cannot be less than
     *   start date`
     * - `Start date cannot be greater than due date`, `Start date cannot be greater
     *   than end date`
     * - `Value: "" is not a choice of the field with identifier: `
     * - `Multiple values are not acceptable for the field with identifier:
     *   `
     * - `Character limit exceeded for field of id ""`
     * - `The template is not applicable to work requests`
     *
     * `POST /work-requests`
     *
     * @experimental
     */
    createWorkRequest: (
      params: Params.CreateWorkRequestParams,
    ) => Promise<Response<Schema.WorkRequestResponse>>;
    /**
     * **Experimental:** Create creative assets for a work request.
     *
     * On a work request with a version 2 (Form Builder) template, the request is
     * checked against the template's logic rules, the same way the app checks
     * it.
     *
     * - **You can only add a file to a field that the logic rules show.** For
     *   example, a rule hides `creative_assets` when `channel` is `Email`. While
     *   `channel` is `Email`, adding a creative asset returns `400`, and the file is not
     *   saved.
     * - **The whole work request is checked, not only the file.** If a required
     *   field that the rules show has no answer, the request returns `400`, and
     *   the file is not saved. Dates that are already saved are not checked
     *   again.
     * - **Answers to fields that the rules hide are cleared** when the work
     *   request is saved.
     * - Templates with a repeatable section are not checked against logic rules.
     *
     * `POST /work-requests/{id}/creative-assets`
     *
     * @experimental
     */
    createWorkRequestCreativeAsset: (
      params: Params.CreateWorkRequestCreativeAssetParams,
    ) => Promise<Response<Schema.CreativeAssetResponse>>;
    /**
     * **Experimental:** Delete a work request attachment.
     *
     * On a work request with a version 2 (Form Builder) template, the request is
     * checked against the template's logic rules, the same way the app checks
     * it.
     *
     * - **You can only remove a file from a field that the logic rules show.**
     *   For example, a rule hides `attachment` when `channel` is `Email`. While
     *   `channel` is `Email`, removing an attachment returns `400`, and the file is
     *   kept.
     * - **The whole work request is checked, not only the file.** If a required
     *   field that the rules show has no answer, the request returns `400`, and
     *   the file is kept. Dates that are already saved are not checked again.
     * - Removing the last file of a required field returns `400`.
     * - **Answers to fields that the rules hide are cleared** when the work
     *   request is saved.
     * - Templates with a repeatable section are not checked against logic rules.
     *
     * `DELETE /work-requests/{work_request_id}/attachments/{attachment_id}`
     *
     * @experimental
     */
    deleteWorkRequestAttachment: (
      params: Params.DeleteWorkRequestAttachmentParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Delete a work request creative asset.
     *
     * On a work request with a version 2 (Form Builder) template, the request is
     * checked against the template's logic rules, the same way the app checks
     * it.
     *
     * - **You can only remove a file from a field that the logic rules show.**
     *   For example, a rule hides `creative_assets` when `channel` is `Email`. While
     *   `channel` is `Email`, removing a creative asset returns `400`, and the file is
     *   kept.
     * - **The whole work request is checked, not only the file.** If a required
     *   field that the rules show has no answer, the request returns `400`, and
     *   the file is kept. Dates that are already saved are not checked again.
     * - Removing the last file of a required field returns `400`.
     * - **Answers to fields that the rules hide are cleared** when the work
     *   request is saved.
     * - Templates with a repeatable section are not checked against logic rules.
     *
     * `DELETE /work-requests/{work_request_id}/creative-assets/{creative_asset_id}`
     *
     * @experimental
     */
    deleteWorkRequestCreativeAsset: (
      params: Params.DeleteWorkRequestCreativeAssetParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Get a work request by ID.
     *
     * `GET /work-requests/{id}`
     *
     * @experimental
     */
    getWorkRequest: (
      params: Params.GetWorkRequestParams,
    ) => Promise<Response<Schema.WorkRequestResponse>>;
    /**
     * **Experimental:** Get a work request comment by ID.
     *
     * `GET /work-requests/{work_request_id}/comments/{comment_id}`
     *
     * @experimental
     */
    getWorkRequestComment: (
      params: Params.GetWorkRequestCommentParams,
    ) => Promise<Response<Schema.WorkRequestCommentResponse>>;
    /**
     * **Experimental:** Get a list of approved assets of a work request.
     *
     * `GET /work-requests/{id}/approved-assets`
     *
     * @experimental
     */
    listWorkRequestApprovedAssets: (
      params: Params.ListWorkRequestApprovedAssetsParams,
    ) => Promise<Response<Schema.ListWorkRequestApprovedAssetsResponse>>;
    /**
     * **Experimental:** Get list of comments for a work request.
     *
     * `GET /work-requests/{id}/comments`
     *
     * @experimental
     */
    listWorkRequestComments: (
      params: Params.ListWorkRequestCommentsParams,
    ) => Promise<Response<Schema.ListWorkRequestCommentsResponse>>;
    /**
     * **Experimental:** Get a list of work request related resources.
     *
     * `GET /work-requests/{id}/related-resources`
     *
     * @experimental
     */
    listWorkRequestRelatedResources: (
      params: Params.ListWorkRequestRelatedResourcesParams,
    ) => Promise<Response<Schema.ListWorkRequestRelatedResourcesResponse>>;
    /**
     * **Experimental:** Get a list of work requests.
     *
     * `GET /work-requests`
     *
     * @experimental
     */
    listWorkRequests: (
      params: Params.ListWorkRequestsParams,
    ) => Promise<Response<Schema.ListWorkRequestsResponse>>;
    /**
     * **Experimental:** Updates a work request.
     *
     * `PATCH /work-requests/{id}`
     *
     * @experimental
     */
    updateWorkRequest: (
      params: Params.UpdateWorkRequestParams,
    ) => Promise<void>;
    /**
     * **Experimental:** Updates a work request form field.
     *
     * On a work request with a version 2 (Form Builder) template, the request is
     * checked against the template's logic rules, the same way the app checks
     * it.
     *
     * - **You can only update a field that the logic rules show.** For example, a
     *   rule hides `email_list` when `channel` is `Social`. While `channel` is
     *   `Social`, updating `email_list` returns `422`.
     * - **The whole work request is checked, not only the field you send.** If a
     *   required field that the rules show has no answer, the request returns
     *   `422`.
     * - **A date is checked only when you change it.** For example, updating
     *   `title` does not fail because `due_date` is already in the past. Setting
     *   `due_date` to a past date returns `422`.
     * - **Answers to fields that the new answer hides are cleared.** For example,
     *   changing `channel` to `Social` clears `email_list`.
     * - Templates with a repeatable section return `422`.
     *
     * `PUT /work-requests/{work_request_id}/form-fields/{form_field_identifier}`
     *
     * @experimental
     */
    updateWorkRequestFormField: (
      params: Params.UpdateWorkRequestFormFieldParams,
    ) => Promise<Response<Schema.WorkRequestRequestFormFieldUpdateResponse>>;
  };
}

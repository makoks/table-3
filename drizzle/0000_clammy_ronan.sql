CREATE TABLE `extraction_runs` (
	`id` text PRIMARY KEY NOT NULL,
	`source_document_id` text NOT NULL,
	`provider` text DEFAULT 'openai' NOT NULL,
	`model` text NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`validation_status` text DEFAULT 'pending' NOT NULL,
	`retry_count` integer DEFAULT 0 NOT NULL,
	`max_retries` integer DEFAULT 2 NOT NULL,
	`missing_fields_json` text,
	`raw_output_json` text,
	`error_message` text,
	`started_at` text NOT NULL,
	`completed_at` text,
	FOREIGN KEY (`source_document_id`) REFERENCES `source_documents`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `extraction_runs_source_document_id_idx` ON `extraction_runs` (`source_document_id`);--> statement-breakpoint
CREATE INDEX `extraction_runs_status_idx` ON `extraction_runs` (`status`);--> statement-breakpoint
CREATE TABLE `project_activities` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` text NOT NULL,
	`activity_type` text NOT NULL,
	`sequence` integer NOT NULL,
	`activity_text` text NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `project_activities_project_id_idx` ON `project_activities` (`project_id`);--> statement-breakpoint
CREATE TABLE `project_budget_items` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` text NOT NULL,
	`budget_line` text NOT NULL,
	`amount` real,
	`percentage` real,
	`currency` text DEFAULT 'USD' NOT NULL,
	`notes` text,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `project_budget_items_project_id_idx` ON `project_budget_items` (`project_id`);--> statement-breakpoint
CREATE TABLE `project_deliverables` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` text NOT NULL,
	`deliverable_name` text NOT NULL,
	`cadence` text,
	`due_date` text,
	`status` text DEFAULT 'Upcoming' NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `project_deliverables_project_id_idx` ON `project_deliverables` (`project_id`);--> statement-breakpoint
CREATE TABLE `project_locations` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` text NOT NULL,
	`location_name` text NOT NULL,
	`location_type` text DEFAULT 'country' NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `project_locations_project_id_idx` ON `project_locations` (`project_id`);--> statement-breakpoint
CREATE TABLE `project_objectives` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` text NOT NULL,
	`objective_number` integer NOT NULL,
	`objective_text` text NOT NULL,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `project_objectives_project_id_idx` ON `project_objectives` (`project_id`);--> statement-breakpoint
CREATE TABLE `project_results` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` text NOT NULL,
	`level` text NOT NULL,
	`expected_result` text NOT NULL,
	`indicator_target` text,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `project_results_project_id_idx` ON `project_results` (`project_id`);--> statement-breakpoint
CREATE TABLE `project_risks` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` text NOT NULL,
	`risk_label` text NOT NULL,
	`rating` text,
	`mitigation` text,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `project_risks_project_id_idx` ON `project_risks` (`project_id`);--> statement-breakpoint
CREATE TABLE `project_workplan_items` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`project_id` text NOT NULL,
	`phase` text NOT NULL,
	`timing` text,
	`key_deliverables` text,
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `project_workplan_items_project_id_idx` ON `project_workplan_items` (`project_id`);--> statement-breakpoint
CREATE TABLE `projects` (
	`id` text PRIMARY KEY NOT NULL,
	`source_document_id` text NOT NULL,
	`source_proposal_number` integer,
	`code` text,
	`title` text NOT NULL,
	`concept_summary` text,
	`executive_summary` text,
	`background_context` text,
	`sector` text,
	`donor` text,
	`donor_fit` text,
	`location_text` text,
	`duration_months` integer,
	`budget_total` real,
	`currency` text DEFAULT 'USD' NOT NULL,
	`beneficiaries_text` text,
	`goal` text,
	`mel_summary` text,
	`sustainability_exit_strategy` text,
	`map_annex_text` text,
	`proposal_status` text,
	`dashboard_status` text DEFAULT 'Pipeline' NOT NULL,
	`manager` text,
	`reviewed_at` text,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	FOREIGN KEY (`source_document_id`) REFERENCES `source_documents`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `projects_source_document_id_idx` ON `projects` (`source_document_id`);--> statement-breakpoint
CREATE INDEX `projects_sector_idx` ON `projects` (`sector`);--> statement-breakpoint
CREATE INDEX `projects_dashboard_status_idx` ON `projects` (`dashboard_status`);--> statement-breakpoint
CREATE TABLE `source_documents` (
	`id` text PRIMARY KEY NOT NULL,
	`file_name` text NOT NULL,
	`mime_type` text NOT NULL,
	`document_type` text NOT NULL,
	`extraction_status` text DEFAULT 'pending' NOT NULL,
	`uploaded_at` text NOT NULL,
	`extracted_at` text,
	`error_message` text
);
--> statement-breakpoint
CREATE INDEX `source_documents_extraction_status_idx` ON `source_documents` (`extraction_status`);
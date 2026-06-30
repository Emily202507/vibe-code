## ADDED Requirements

### Requirement: Curated major list
The system SHALL display only a curated set of ~20 popular and diverse college majors instead of the full 175-row dataset. The curated list SHALL span STEM, business, arts, health, education, and social sciences. Major names SHALL be displayed in Title Case (e.g., "Computer Science") instead of ALL CAPS.

#### Scenario: User sees curated list
- **WHEN** the page loads and the user views the major selection dropdown
- **THEN** only ~20 curated majors are shown, all in Title Case

#### Scenario: Missing major disclaimer
- **WHEN** a user's specific major is not in the curated list
- **THEN** a disclaimer message reads "Don't see your major? We're working on expanding coverage."

### Requirement: Searchable dropdown
The system SHALL provide a filterable text input that narrows the curated major list as the user types. The dropdown SHALL show matching results and allow selection via click.

#### Scenario: User filters majors by typing
- **WHEN** the user types "Comp" into the major selection input
- **THEN** only majors containing "Comp" (case-insensitive) are displayed

### Requirement: Try another major navigation
The system SHALL display a "Try another major" button at the bottom of the verdict section. Clicking it SHALL scroll the user back to the major selection section and clear the current selection.

#### Scenario: User clicks try another major
- **WHEN** the user clicks the "Try another major" button in the verdict section
- **THEN** the page smooth-scrolls to the major selection section

### Requirement: Hero imagery
The system SHALL display a calming, abstract hero image in the HeroStory section to provide visual warmth and reinforce the mindfulness aesthetic.

#### Scenario: Hero image renders
- **WHEN** the landing page loads
- **THEN** a calming gradient image is visible in the hero section

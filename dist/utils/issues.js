import { initRegistry } from '../helpers';
export async function fetchRepairsIssues() {
    const hass = window.haNunjucks.hass;
    const repairsIssues = (await hass.connection.sendMessagePromise({
        type: 'repairs/list_issues',
    })).issues;
    const issues = {};
    for (const issue of repairsIssues) {
        if (!issue.ignored) {
            issues[`${issue.issue_domain || issue.domain},${issue.issue_id}`] = issue;
        }
    }
    window.haNunjucks.repairsIssues.issues = issues;
}
export function issues() {
    initRegistry('repairsIssues');
    return window.haNunjucks.repairsIssues.issues;
}
export function issue(domain, issue_id) {
    initRegistry('repairsIssues');
    return window.haNunjucks.repairsIssues.issues[`${domain},${issue_id}`];
}

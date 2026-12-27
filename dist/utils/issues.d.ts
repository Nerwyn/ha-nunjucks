import { RepairsIssue } from '../models/interfaces/registries';
export declare function fetchRepairsIssues(): Promise<void>;
export declare function issues(): Record<string, RepairsIssue>;
export declare function issue(domain: string, issue_id: string): RepairsIssue;

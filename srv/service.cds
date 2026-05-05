using { RobertPatterson_1_46 as my } from '../db/schema.cds';

@path: '/service/robertPatterson_1_46'
@requires: 'authenticated-user'
service robertPatterson_1_46Srv {
  @odata.draft.enabled
  entity CustomerMessage as projection on my.CustomerMessage;
}
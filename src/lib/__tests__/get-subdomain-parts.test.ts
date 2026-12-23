import { getSubdomainParts } from '../get-subdomain-parts.ts'

describe('getSubdomainParts', () => {
  it('matches only exact ipfs/ipns protocol labels with a preceding id', () => {
    expect(getSubdomainParts('https://bafyfoo.ipfs.ipfs-gateway.com/index.html')).toEqual({
      id: 'bafyfoo',
      protocol: 'ipfs',
      parentDomain: 'ipfs-gateway.com'
    })
    expect(getSubdomainParts('https://ipfs-gateway.example.com/')).toEqual({
      id: null,
      protocol: null,
      parentDomain: 'ipfs-gateway.example.com'
    })
    expect(getSubdomainParts('https://ipfs.tech/')).toEqual({
      id: null,
      protocol: null,
      parentDomain: 'ipfs.tech'
    })
  })
})

import{j as r}from"./iframe-BHP41e6Z.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-C_G-6tdl.js";import{I as n}from"./icon-BPmyamNG.js";import{L as l}from"./leaf-CMoZEJlx.js";import{C as g}from"./chevron-right-BLgUbmgV.js";import{T as a}from"./text-CRWmV1nK.js";import{D as h,a as u,b as x,d as j,e as C}from"./dialog-Dg8LE_d0.js";import{B as f}from"./button-GGqYC_Ab.js";import{C as D}from"./collection-layout-awJ-L698.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-D7hYff43.js";import"./useRenderElement-BpDgQ2Ct.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-DVLYCS-m.js";import"./tooltip-CHTF2XLJ.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BYFbn248.js";import"./ReactStore-BxdygR9F.js";import"./index-C7lxcL3y.js";import"./index-zTfvWsNk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DPD_SZyP.js";import"./useIsoLayoutEffect-OFL4-4-s.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BlbJFP6v.js";import"./with-selector-DAVCF3wE.js";import"./FloatingRootStore-B8_0QEkD.js";import"./useOpenChangeComplete-Db237hn9.js";import"./useAnimationFrame-duA6_gl2.js";import"./useOnMount-BPukspc2.js";import"./useTimeout-lsrBBn2g.js";import"./useTransitionStatus-DoBypzlx.js";import"./store-CTAsYmxU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BAFhnrpM.js";import"./useBaseUiId-DlZ0oH-V.js";import"./safePolygon-BaUWnel2.js";import"./useFocus-CZMsIGdv.js";import"./usePopupHandleStore-I9IdUk0t.js";import"./FloatingPortalLite-DJKjsgbt.js";import"./usePositioner-BDZA-iD8.js";import"./DirectionContext-BnpjiFtX.js";/* empty css               */import"./x-BpYIqZ5B.js";import"./DialogRoot-BTxJrxZj.js";import"./DialogTrigger--FZCpMDa.js";import"./useOpenInteractionType-CUgRgRuV.js";import"./useValueChanged-ggE05IY-.js";import"./useButton-DV9aMcys.js";import"./composite-DrRmP47D.js";import"./inertValue-C8F4Kya6.js";import"./loader-circle-C5j9RVd8.js";import"./sparkle-Crp6Goj3.js";import"./plus-DuZQepxV.js";import"./sparkles-DU14AImx.js";import"./indicator-KgKmvcOY.js";import"./Button-vTUaWnex.js";import"./page-header-surface-fzy8834Z.js";const zr={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => <Card render={<a href="#ingredients" />} interaction="link">
      <CardHeader bottomInset="compact">
        <div className="pf-card-story-link-heading">
          <span data-card-link-icon="">
            <Icon size="large" tone="warning">
              <Leaf />
            </Icon>
          </span>
          <Icon tone="muted" data-card-link-arrow="">
            <ChevronRight />
          </Icon>
        </div>
        <CardTitle render={<h2 />} size="medium">
          Ingredients
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>
          Browse ingredients and compare their specifications.
        </CardDescription>
      </CardContent>
    </Card>
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <Text variant="status-code" render={<h1 />}>
        404
      </Text>
      <Text variant="figure" render={<h2 />} weight="semibold">
        Page not found
      </Text>
    </>
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger render={<Button />}>Search</DialogTrigger>
      <DialogContent size="search" closeLabel="Close search">
        <DialogTitle>Search</DialogTitle>
        <DialogDescription>Find resources and projects.</DialogDescription>
      </DialogContent>
    </Dialog>
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <CollectionPageHeader icon="projects" title="Projects" description="Explore your formulation projects, recipes and shared specifications." descriptionLines={1} />
}`,...t.parameters?.docs?.source}}};const Rr=["Resource","StatusCode","Search","SingleLineDescription"];export{e as Resource,o as Search,t as SingleLineDescription,i as StatusCode,Rr as __namedExportsOrder,zr as default};

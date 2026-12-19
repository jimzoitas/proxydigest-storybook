import{j as r}from"./iframe-BLEXnZ4p.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-lYMotwmd.js";import{I as n}from"./icon-KPJuKFbx.js";import{L as l}from"./leaf-D2vkorCF.js";import{C as g}from"./chevron-right-BkIuOqzn.js";import{T as a}from"./text-DhwsktVw.js";import{D as h,a as u,b as x,d as j,e as C}from"./dialog-Dq4ogzWU.js";import{B as f}from"./button-DDLgpcJY.js";import{C as D}from"./collection-layout-CxL-nCOg.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-BkQ3DGo7.js";import"./useRenderElement-D2Vb2fDE.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-BcDaq1cy.js";import"./tooltip-BT5yplqi.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DLZDZJPS.js";import"./ReactStore-VluJMXxH.js";import"./index-Cxzh7Uxy.js";import"./index-BoNUMCKl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CTB8kWYV.js";import"./useIsoLayoutEffect-Cs5u0Wjd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CQmItOW6.js";import"./with-selector-BEZpxDv5.js";import"./FloatingRootStore-BWWfJmBg.js";import"./useOpenChangeComplete-CN9kEMpc.js";import"./useAnimationFrame-9eLdIaUA.js";import"./useOnMount-DP-AgE6d.js";import"./useTimeout-C6jTxYxE.js";import"./useTransitionStatus-KbsvHnLf.js";import"./store-DAfHVHAT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DIxLXpZL.js";import"./useBaseUiId-8-qrmCK3.js";import"./safePolygon-eCJA8h72.js";import"./useFocus-Dmm1AGoT.js";import"./usePopupHandleStore-910Mejwa.js";import"./FloatingPortalLite-sJA_DRNN.js";import"./usePositioner-CqVOMerc.js";import"./DirectionContext-DHbJEhKG.js";/* empty css               */import"./x-Hv8b_BkT.js";import"./DialogRoot-CVAUQdw8.js";import"./DialogTrigger-BhlYdWU4.js";import"./useOpenInteractionType-CPaTixCT.js";import"./useValueChanged-D6ezTF-O.js";import"./useButton-BqyVzk3K.js";import"./composite-DrRmP47D.js";import"./inertValue-BU9QWpPn.js";import"./indicator-B6ANGNev.js";import"./Button-BMvogWo0.js";import"./loader-circle-BxpHbykm.js";import"./page-header-surface-C5Ynjo79.js";const Lr={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};const yr=["Resource","StatusCode","Search","SingleLineDescription"];export{e as Resource,o as Search,t as SingleLineDescription,i as StatusCode,yr as __namedExportsOrder,Lr as default};

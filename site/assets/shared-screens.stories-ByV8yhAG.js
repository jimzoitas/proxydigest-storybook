import{j as r}from"./iframe-rrSocka_.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-DzyN-mbP.js";import{I as n}from"./icon-r6Ym_dmH.js";import{L as l}from"./leaf-CYs_xxET.js";import{C as g}from"./chevron-right-JEsX98R2.js";import{T as a}from"./text-XlirqvKZ.js";import{D as h,g as u,a as x,c as j,h as C}from"./dialog-672_NEg0.js";import{B as f}from"./button-Ds6BQuGF.js";import{C as D}from"./collection-layout-EQ4k9un6.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-1-w79iKS.js";import"./useRenderElement-BFObgOOW.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-BRKMT2FJ.js";import"./tooltip-BOuFNSLh.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CFi8OVn8.js";import"./ReactStore-Bh0GOZ_3.js";import"./index-DIg7h-xP.js";import"./index-C3GEyLXd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CICH0yrE.js";import"./useIsoLayoutEffect-CE65v6or.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C_bCtbBT.js";import"./with-selector-gC4nVrun.js";import"./FloatingRootStore-BJuPvnf1.js";import"./useOpenChangeComplete-hWzgIg0q.js";import"./useAnimationFrame-CN0VQa6R.js";import"./useOnMount-BZTwmXZB.js";import"./useTimeout-DENFLKEO.js";import"./useTransitionStatus-DdDUYgeE.js";import"./store-BNNKjPVJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DiRETjf5.js";import"./useBaseUiId-DeD9fSln.js";import"./safePolygon-71G7SXed.js";import"./useFocus-J-86Ycvi.js";import"./usePopupHandleStore-Dt8T1uC-.js";import"./FloatingPortalLite-AbTqXInH.js";import"./usePositioner-CxiHcXbI.js";import"./DirectionContext-uCzQZ_cT.js";/* empty css               */import"./x-DDKDD65S.js";import"./DialogRoot-BM6CXc32.js";import"./DialogTrigger-BbpSYsDT.js";import"./useOpenInteractionType-Biqa_lGn.js";import"./useValueChanged-BCidX2_9.js";import"./useButton-DwAMj3wM.js";import"./composite-DrRmP47D.js";import"./inertValue-vsbZtLiv.js";import"./indicator-DhG2Ap7G.js";import"./Button-MT1bCCMa.js";import"./loader-circle-CfA4bhB0.js";import"./page-header-surface-DpYLcZTT.js";const br={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};const yr=["Resource","StatusCode","Search","SingleLineDescription"];export{e as Resource,o as Search,t as SingleLineDescription,i as StatusCode,yr as __namedExportsOrder,br as default};

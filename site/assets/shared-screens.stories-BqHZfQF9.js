import{j as r}from"./iframe-CcA-K3iZ.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-CJ8i5CF4.js";import{I as n}from"./icon-Cr_ImhRE.js";import{L as l}from"./leaf-MrdKWC82.js";import{C as g}from"./chevron-right-B_RzqQm7.js";import{T as a}from"./text-FzUQJPXt.js";import{D as h,g as u,a as x,c as j,h as C}from"./dialog-DBgaTR1d.js";import{B as f}from"./button-J8XNYuqU.js";import{C as D}from"./collection-layout-jQKHZWQ8.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-C4XCv22d.js";import"./useRenderElement-C62I_SIs.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-BhiiPzRF.js";import"./tooltip-z56qLzQc.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BgCic9LL.js";import"./ReactStore-DPG_AU6i.js";import"./index-DuT9heG7.js";import"./index-DwlgoKe7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-4_3bomI6.js";import"./useIsoLayoutEffect-CF10qZhV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ABNbIhGU.js";import"./with-selector-DFQIZxBE.js";import"./FloatingRootStore-BmviFWkV.js";import"./useOpenChangeComplete-Cp-mhT9A.js";import"./useAnimationFrame-kSzZBx6D.js";import"./useOnMount-BGZOLqa5.js";import"./useTimeout-BlCfipDM.js";import"./useTransitionStatus-C0--u-VL.js";import"./store-BLMwkBbw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DMQ7HHg1.js";import"./useBaseUiId-CFXOoR-P.js";import"./safePolygon-_fIl-01B.js";import"./useFocus-DUrt_qF8.js";import"./usePopupHandleStore-CgeD_fzA.js";import"./FloatingPortalLite-yMqxjbTP.js";import"./usePositioner-occ3hYkP.js";import"./DirectionContext-DTgzKQjn.js";/* empty css               */import"./x-ClnEvTxC.js";import"./DialogRoot-0ijAXz0g.js";import"./DialogTrigger-CQcIlMMF.js";import"./useOpenInteractionType-kywdlNVF.js";import"./useValueChanged-CKhFOs2Z.js";import"./useButton-DgcuMSl5.js";import"./composite-DrRmP47D.js";import"./inertValue-pHSPJViV.js";import"./indicator-qPCj90Df.js";import"./Button-DS6TAN8I.js";import"./loader-circle-BtjL0jSM.js";import"./page-header-surface-DBIrQ-UM.js";const br={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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

import{j as r}from"./iframe-CXnYhzz-.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-9nz_x7fn.js";import{I as n}from"./icon-CtB41qLd.js";import{L as l}from"./leaf-CuC9OeLc.js";import{C as g}from"./chevron-right-rYT7hZw7.js";import{T as a}from"./text-BcVmTsjg.js";import{D as h,a as u,b as x,d as j,e as C}from"./dialog-BjwsjE0P.js";import{B as f}from"./button-DIU3OgRF.js";import{C as D}from"./collection-layout-OgUeBZ0Z.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-C2galfSA.js";import"./useRenderElement-Dr5eVdm1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-DlduBTWi.js";import"./tooltip-BGb-J5E5.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DfCIxUwc.js";import"./ReactStore-Lb_2LgTF.js";import"./index-CucM2qYI.js";import"./index-YuZ1QWHi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DeAuPcXp.js";import"./useIsoLayoutEffect-C2zTAI1Z.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BZQocEW7.js";import"./with-selector-DND4qNyM.js";import"./FloatingRootStore-DIRl0Hfn.js";import"./useOpenChangeComplete-S_M_kr6C.js";import"./useAnimationFrame-C65UwOjl.js";import"./useOnMount-ChrU6pbd.js";import"./useTimeout-Cm_JTzde.js";import"./useTransitionStatus-DCO4wjXq.js";import"./store-Di4aUFHs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CTPp68Ji.js";import"./useBaseUiId-CwdNTltm.js";import"./safePolygon-D4xhceQI.js";import"./useFocus-C8WyOw4Q.js";import"./usePopupHandleStore-gpmOtGW4.js";import"./FloatingPortalLite-DJDfzpSJ.js";import"./usePositioner-CiZw8Cca.js";import"./DirectionContext-BmDSbdTo.js";/* empty css               */import"./x-BhNt1yox.js";import"./DialogRoot-DI5rHUZK.js";import"./DialogTrigger-A3B1ukJu.js";import"./useOpenInteractionType-srpQxkY6.js";import"./useValueChanged-Cx0bcIEQ.js";import"./useButton-BkTd7prG.js";import"./composite-DrRmP47D.js";import"./inertValue-y9d9UcLJ.js";import"./indicator-D01s3pMr.js";import"./Button-BPKTD9U8.js";import"./loader-circle-CszkR77U.js";import"./page-header-surface-BDkXen9T.js";const Lr={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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

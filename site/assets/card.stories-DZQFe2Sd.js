import{j as e,r as y}from"./iframe-B0U7VDM3.js";import{C as r,a as s,b as t,d as b,c as S,e as E}from"./card-2PSh8Baz.js";import{B as g}from"./button-BfRX_DOM.js";import{a as T,b as H}from"./detail-workspace-BxSRIFZq.js";import{S as k}from"./sliders-horizontal-5duYSJvy.js";import{P as D}from"./pencil-BD9BZEfP.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-CXtNnCwu.js";import"./useRenderElement-B7KeiO5H.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./indicator-pNDQPhYK.js";import"./Button-DqX1GPOh.js";import"./useButton-C8kSGF5t.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-7LM6NWe1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BzIpY3eb.js";import"./createLucideIcon-Dl6ToLoB.js";import"./tabs-rail-CnkdXu50.js";import"./page-header-surface-C0-bAWhP.js";import"./text-CqRqFdQC.js";import"./tooltip-CuD1TMhF.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CT0WnOVp.js";import"./ReactStore-CYLuF_4S.js";import"./index-DwrNXSD_.js";import"./index-CODxXjWr.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B5D2EHzm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-yIfbcfRr.js";import"./with-selector-BzXJIVck.js";import"./FloatingRootStore-Cqtob5Eh.js";import"./useOpenChangeComplete-DYy7dPvv.js";import"./useAnimationFrame-BxVclzRw.js";import"./useOnMount-DYhbhnNG.js";import"./useTimeout-c9EwMmcQ.js";import"./useTransitionStatus-AapAxqlv.js";import"./store-DpcLbiO-.js";import"./useValueAsRef-D7KRNm58.js";import"./useBaseUiId-CgR1faIP.js";import"./safePolygon-DhsLfB6Z.js";import"./useFocus-Dt-yo6ri.js";import"./usePopupHandleStore-D8cjlEEe.js";import"./FloatingPortalLite-7jnK36NE.js";import"./usePositioner-D8meXAyN.js";import"./DirectionContext-B-33kExt.js";import"./separator-ByU-yW4P.js";import"./Separator-BL1St-0m.js";const Be={title:"Design System Package/Card",component:r,parameters:{controls:{include:["children","appearance","surface"]}},args:{children:"Related recipe information.",appearance:"raised"},argTypes:{children:{control:"text"},appearance:{control:"inline-radio",options:["raised","outlined","flat"]},surface:{control:"inline-radio",options:["raised","muted","amber","blue","mint","rose"]}},render:({children:o,...a})=>e.jsxs(r,{...a,className:"pf-card-story-frame",children:[e.jsxs(s,{children:[e.jsx(t,{render:e.jsx("h2",{}),children:"Oat drink"}),e.jsx(b,{children:"Recipe overview"})]}),e.jsx(S,{children:o}),e.jsx(E,{children:e.jsx(g,{children:"Open recipe"})})]})},d={},n={render:()=>e.jsxs(T,{children:[e.jsx(r,{appearance:"outlined",children:e.jsx(s,{size:"compact",children:e.jsx(t,{render:e.jsx("h2",{}),children:"Photos"})})}),e.jsx(r,{appearance:"outlined",children:e.jsx(s,{size:"compact",children:e.jsx(H,{actions:e.jsxs(e.Fragment,{children:[e.jsxs(g,{size:"small",emphasis:"secondary","aria-label":"Optimize",title:"Optimize",children:[e.jsx(k,{}),e.jsx("span",{"data-card-action-label":!0,children:"Optimize"})]}),e.jsxs(g,{size:"small",emphasis:"secondary","aria-label":"Edit description",title:"Edit description",children:[e.jsx(D,{}),e.jsx("span",{"data-card-action-label":!0,children:"Edit description"})]})]}),children:e.jsx(t,{render:e.jsx("h2",{}),children:"About"})})})})]})},p={args:{surface:"muted"}},m={args:{surface:"amber"}},l={args:{surface:"blue"}},u={args:{surface:"mint"}},h={args:{surface:"rose"}},i={render:()=>e.jsx(e.Fragment,{children:[["mint","Must include"],["rose","Must not include"],["amber","Exclude major allergens"]].map(([o,a])=>e.jsx(r,{surface:o,className:"pf-card-story-frame",children:e.jsx(s,{children:e.jsx(t,{render:e.jsx("h2",{}),children:a})})},o))})},x={args:{appearance:"outlined"}},C={args:{appearance:"flat"}},c={render:function(){const[a,z]=y.useState(!1);return e.jsxs("div",{children:[e.jsx(r,{render:e.jsx("button",{type:"button"}),interaction:"disclosure","aria-expanded":a,onClick:()=>z(!a),children:e.jsx("span",{children:"Choose a prompt"})}),a&&e.jsx("p",{children:"Start from a recipe brief or a finished product."})]})}},j={render:()=>e.jsx(r,{children:e.jsx(s,{size:"compact",children:e.jsx(t,{size:"compact",render:e.jsx("h2",{}),children:"Workspace access"})})})},f={render:()=>e.jsxs(r,{children:[e.jsx(s,{bottomInset:"compact",children:e.jsx(t,{render:e.jsx("h3",{}),children:"Resources"})}),e.jsx(S,{children:e.jsx(b,{children:"Browse ingredients and equipment."})})]})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <DetailWorkspaceGrid>
      <Card appearance="outlined">
        <CardHeader size="compact">
          <CardTitle render={<h2 />}>Photos</CardTitle>
        </CardHeader>
      </Card>
      <Card appearance="outlined">
        <CardHeader size="compact">
          <DetailWorkspaceToolbar actions={<>
                <Button size="small" emphasis="secondary" aria-label="Optimize" title="Optimize">
                  <SlidersHorizontal />
                  <span data-card-action-label>Optimize</span>
                </Button>
                <Button size="small" emphasis="secondary" aria-label="Edit description" title="Edit description">
                  <Pencil />
                  <span data-card-action-label>Edit description</span>
                </Button>
              </>}>
            <CardTitle render={<h2 />}>About</CardTitle>
          </DetailWorkspaceToolbar>
        </CardHeader>
      </Card>
    </DetailWorkspaceGrid>
}`,...n.parameters?.docs?.source},description:{story:"Equal-height title and action rows. Narrow the canvas to see icon actions.",...n.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "muted"
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "amber"
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "blue"
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "mint"
  }
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "rose"
  }
}`,...h.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <>
      {([["mint", "Must include"], ["rose", "Must not include"], ["amber", "Exclude major allergens"]] as const).map(([surface, label]) => <Card key={surface} surface={surface} className="pf-card-story-frame">
          <CardHeader>
            <CardTitle render={<h2 />}>{label}</CardTitle>
          </CardHeader>
        </Card>)}
    </>
}`,...i.parameters?.docs?.source},description:{story:"Editable rules use full light tints and softened dark tints. Read-only rules use the default surface.",...i.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "outlined"
  }
}`,...x.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "flat"
  }
}`,...C.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: function DisclosureExample() {
    const [expanded, setExpanded] = useState(false);
    return <div>
        <Card render={<button type="button" />} interaction="disclosure" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          <span>Choose a prompt</span>
        </Card>
        {expanded && <p>Start from a recipe brief or a finished product.</p>}
      </div>;
  }
}`,...c.parameters?.docs?.source},description:{story:"The button owns disclosure state. Focus and selection remain visible together.",...c.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <Card>
      <CardHeader size="compact">
        <CardTitle size="compact" render={<h2 />}>
          Workspace access
        </CardTitle>
      </CardHeader>
    </Card>
}`,...j.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Card>
      <CardHeader bottomInset="compact">
        <CardTitle render={<h3 />}>Resources</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>Browse ingredients and equipment.</CardDescription>
      </CardContent>
    </Card>
}`,...f.parameters?.docs?.source}}};const Oe=["Playground","CompactHeaders","Muted","Amber","Blue","Mint","Rose","IngredientRules","Outlined","Flat","Disclosure","CompactTitle","ShortBottomInset"];export{m as Amber,l as Blue,n as CompactHeaders,j as CompactTitle,c as Disclosure,C as Flat,i as IngredientRules,u as Mint,p as Muted,x as Outlined,d as Playground,h as Rose,f as ShortBottomInset,Oe as __namedExportsOrder,Be as default};

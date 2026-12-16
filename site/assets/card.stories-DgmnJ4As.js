import{j as e,r as b}from"./iframe-QUvk1J-y.js";import{C as a,a as i,b as c,d as z,c as S,e as y}from"./card-0tazKGem.js";import{B as C}from"./button-BJQl0frG.js";import{a as E,b as T}from"./detail-workspace-CEJvejY2.js";import{S as k}from"./sliders-horizontal-lpVC4HZY.js";import{P as H}from"./pencil-B8FQdPTt.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-DyIZ7xFJ.js";import"./useRenderElement-CRX8oxAU.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./indicator-Dr_b_KN6.js";import"./Button-D4qPD4l8.js";import"./useButton-CClzPK5S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CZsRifZk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-OBjavmMF.js";import"./createLucideIcon-Bk1c8ymN.js";import"./tabs-rail-csZO2Iwy.js";import"./page-header-surface-BiCUUxIB.js";import"./text-ByzwdQC3.js";import"./tooltip-DlGNQnjh.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DmVhlNMV.js";import"./ReactStore-CpaCtWyb.js";import"./index-CxYDJD0a.js";import"./index-CQYJ0UXn.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BxgCihJN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClqUzC0d.js";import"./with-selector-BYaYN9q0.js";import"./FloatingRootStore-kYGUzRHl.js";import"./useOpenChangeComplete-B3rr1_PZ.js";import"./useAnimationFrame-B9Z1ifI0.js";import"./useOnMount-CFgvkH7l.js";import"./useTimeout-BPPeNrDf.js";import"./useTransitionStatus-Ct5Q0H2F.js";import"./store-C5JzEmyp.js";import"./useValueAsRef-Cihm1ZR2.js";import"./useBaseUiId-CM5o64cH.js";import"./safePolygon-twb1Jcu-.js";import"./useFocus-CN0xr-U6.js";import"./usePopupHandleStore-Dc2hHNNo.js";import"./FloatingPortalLite-CueuB1NV.js";import"./usePositioner-bxa2JPuY.js";import"./DirectionContext-aL7iqEds.js";import"./separator-Cy7R7XjN.js";import"./Separator-mB0yP_-1.js";const De={title:"Design System Package/Card",component:a,parameters:{controls:{include:["children","appearance","surface"]}},args:{children:"Related recipe information.",appearance:"raised"},argTypes:{children:{control:"text"},appearance:{control:"inline-radio",options:["raised","outlined","flat"]},surface:{control:"inline-radio",options:["raised","muted","amber","blue","mint","rose"]}},render:({children:s,...r})=>e.jsxs(a,{...r,className:"pf-card-story-frame",children:[e.jsxs(i,{children:[e.jsx(c,{render:e.jsx("h2",{}),children:"Oat drink"}),e.jsx(z,{children:"Recipe overview"})]}),e.jsx(S,{children:s}),e.jsx(y,{children:e.jsx(C,{children:"Open recipe"})})]})},d={},t={render:()=>e.jsxs(E,{children:[e.jsx(a,{appearance:"outlined",children:e.jsx(i,{size:"compact",children:e.jsx(c,{render:e.jsx("h2",{}),children:"Photos"})})}),e.jsx(a,{appearance:"outlined",children:e.jsx(i,{size:"compact",children:e.jsx(T,{actions:e.jsxs(e.Fragment,{children:[e.jsxs(C,{size:"small",emphasis:"secondary","aria-label":"Optimize",title:"Optimize",children:[e.jsx(k,{}),e.jsx("span",{"data-card-action-label":!0,children:"Optimize"})]}),e.jsxs(C,{size:"small",emphasis:"secondary","aria-label":"Edit description",title:"Edit description",children:[e.jsx(H,{}),e.jsx("span",{"data-card-action-label":!0,children:"Edit description"})]})]}),children:e.jsx(c,{render:e.jsx("h2",{}),children:"About"})})})})]})},p={args:{surface:"muted"}},m={args:{surface:"amber"}},l={args:{surface:"blue"}},u={args:{surface:"mint"}},h={args:{surface:"rose"}},o={render:()=>e.jsx(e.Fragment,{children:[["mint","Must include"],["rose","Must not include"],["amber","Exclude major allergens"]].map(([s,r])=>e.jsx(a,{surface:s,className:"pf-card-story-frame",children:e.jsx(i,{children:e.jsx(c,{render:e.jsx("h2",{}),children:r})})},s))})},x={args:{appearance:"outlined"}},f={args:{appearance:"flat"}},n={render:function(){const[r,g]=b.useState(!1);return e.jsxs("div",{children:[e.jsx(a,{render:e.jsx("button",{type:"button"}),interaction:"disclosure","aria-expanded":r,onClick:()=>g(!r),children:e.jsx("span",{children:"Choose a prompt"})}),r&&e.jsx("p",{children:"Start from a recipe brief or a finished product."})]})}},j={render:()=>e.jsx(a,{children:e.jsx(i,{size:"compact",children:e.jsx(c,{size:"compact",render:e.jsx("h2",{}),children:"Workspace access"})})})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source},description:{story:"Equal-height title and action rows. Narrow the canvas to see icon actions.",...t.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <>
      {([["mint", "Must include"], ["rose", "Must not include"], ["amber", "Exclude major allergens"]] as const).map(([surface, label]) => <Card key={surface} surface={surface} className="pf-card-story-frame">
          <CardHeader>
            <CardTitle render={<h2 />}>{label}</CardTitle>
          </CardHeader>
        </Card>)}
    </>
}`,...o.parameters?.docs?.source},description:{story:"Editable rules use full light tints and softened dark tints. Read-only rules use the default surface.",...o.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "outlined"
  }
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "flat"
  }
}`,...f.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: function DisclosureExample() {
    const [expanded, setExpanded] = useState(false);
    return <div>
        <Card render={<button type="button" />} interaction="disclosure" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          <span>Choose a prompt</span>
        </Card>
        {expanded && <p>Start from a recipe brief or a finished product.</p>}
      </div>;
  }
}`,...n.parameters?.docs?.source},description:{story:"The button owns disclosure state. Focus and selection remain visible together.",...n.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <Card>
      <CardHeader size="compact">
        <CardTitle size="compact" render={<h2 />}>
          Workspace access
        </CardTitle>
      </CardHeader>
    </Card>
}`,...j.parameters?.docs?.source}}};const Oe=["Playground","CompactHeaders","Muted","Amber","Blue","Mint","Rose","IngredientRules","Outlined","Flat","Disclosure","CompactTitle"];export{m as Amber,l as Blue,t as CompactHeaders,j as CompactTitle,n as Disclosure,f as Flat,o as IngredientRules,u as Mint,p as Muted,x as Outlined,d as Playground,h as Rose,Oe as __namedExportsOrder,De as default};

import{j as e,r as H}from"./iframe-D0xNt0SJ.js";import{C as r,a as s,b as t,d as S,c as z,e as y}from"./card-ZSS-qmtU.js";import{B as b}from"./button-Dr0OIhQk.js";import{a as E,b as k}from"./detail-workspace-CgtDrkyg.js";import{S as B}from"./sliders-horizontal-DH7m-zn2.js";import{P as D}from"./pencil-zrqbLkn2.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-cjxyjSJ3.js";import"./useRenderElement-D9GLNK89.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./indicator-B3OGTIT_.js";import"./Button-DtrcIAoJ.js";import"./useButton-CT0PrBrU.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C9Op6ngM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BcO4-Sq1.js";import"./createLucideIcon-3e0SK1Ft.js";import"./tabs-rail-DUFAkrzL.js";import"./page-header-surface-BCWuZ48s.js";import"./text-BeW-Pbw4.js";import"./tooltip-DCZ3shBO.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-m1vHXRg0.js";import"./ReactStore-DAxdj1Np.js";import"./index-DDD7mMC-.js";import"./index-Cy9N1Age.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DmjD0NLx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D7PrDDmj.js";import"./with-selector-DkOoq3Nq.js";import"./FloatingRootStore-BSdvZbaU.js";import"./useOpenChangeComplete-BmQXlqEK.js";import"./useAnimationFrame-CocdTabW.js";import"./useOnMount-CfbaswBk.js";import"./useTimeout-BxdbtGE3.js";import"./useTransitionStatus-CsnvVUWz.js";import"./store-CZgHIwqD.js";import"./useValueAsRef-B-6A0nWU.js";import"./useBaseUiId-D16seD9D.js";import"./safePolygon-CbTg5juN.js";import"./useFocus-Cg5qDFwP.js";import"./usePopupHandleStore-jFTB02BH.js";import"./FloatingPortalLite-DghdrfOC.js";import"./usePositioner-kS5a9jJ9.js";import"./DirectionContext-BlAZe7wD.js";import"./separator-D19N7ld1.js";import"./Separator-DeqDjGAr.js";const Oe={title:"Design System Package/Card",component:r,parameters:{controls:{include:["children","appearance","surface"]}},args:{children:"Related recipe information.",appearance:"raised"},argTypes:{children:{control:"text"},appearance:{control:"inline-radio",options:["raised","outlined","flat"]},surface:{control:"inline-radio",options:["raised","muted","amber","blue","mint","rose"]}},render:({children:n,...a})=>e.jsxs(r,{...a,className:"pf-card-story-frame",children:[e.jsxs(s,{children:[e.jsx(t,{render:e.jsx("h2",{}),children:"Oat drink"}),e.jsx(S,{children:"Recipe overview"})]}),e.jsx(z,{children:n}),e.jsx(y,{children:e.jsx(b,{children:"Open recipe"})})]})},c={},o={render:()=>e.jsxs(E,{children:[e.jsx(r,{appearance:"outlined",children:e.jsx(s,{size:"compact",children:e.jsx(t,{render:e.jsx("h2",{}),children:"Photos"})})}),e.jsx(r,{appearance:"outlined",children:e.jsx(s,{size:"compact",children:e.jsx(k,{actions:e.jsxs(e.Fragment,{children:[e.jsxs(b,{size:"small",emphasis:"secondary","aria-label":"Optimize",title:"Optimize",children:[e.jsx(B,{}),e.jsx("span",{"data-card-action-label":!0,children:"Optimize"})]}),e.jsxs(b,{size:"small",emphasis:"secondary","aria-label":"Edit description",title:"Edit description",children:[e.jsx(D,{}),e.jsx("span",{"data-card-action-label":!0,children:"Edit description"})]})]}),children:e.jsx(t,{render:e.jsx("h2",{}),children:"About"})})})})]})},p={args:{surface:"muted"}},m={args:{surface:"amber"}},l={args:{surface:"blue"}},u={args:{surface:"mint"}},h={args:{surface:"rose"}},i={render:()=>e.jsx(e.Fragment,{children:[["mint","Must include"],["rose","Must not include"],["amber","Exclude major allergens"]].map(([n,a])=>e.jsx(r,{surface:n,className:"pf-card-story-frame",children:e.jsx(s,{children:e.jsx(t,{render:e.jsx("h2",{}),children:a})})},n))})},x={args:{appearance:"outlined"}},C={args:{appearance:"flat"}},d={render:function(){const[a,T]=H.useState(!1);return e.jsxs("div",{children:[e.jsx(r,{render:e.jsx("button",{type:"button"}),interaction:"disclosure","aria-expanded":a,onClick:()=>T(!a),children:e.jsx("span",{children:"Choose a prompt"})}),a&&e.jsx("p",{children:"Start from a recipe brief or a finished product."})]})}},j={render:()=>e.jsx(r,{children:e.jsx(s,{size:"compact",children:e.jsx(t,{size:"compact",render:e.jsx("h2",{}),children:"Workspace access"})})})},g={render:()=>e.jsxs(r,{children:[e.jsx(s,{bottomInset:"compact",children:e.jsx(t,{render:e.jsx("h3",{}),children:"Resources"})}),e.jsx(z,{children:e.jsx(S,{children:"Browse ingredients and equipment."})})]})},f={render:()=>e.jsxs(r,{appearance:"outlined",children:[e.jsx(s,{size:"compact",appearance:"tinted",children:e.jsx(t,{children:"Batch size"})}),e.jsx(z,{children:"20 kg"})]})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source},description:{story:"Equal-height title and action rows. Narrow the canvas to see icon actions.",...o.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function DisclosureExample() {
    const [expanded, setExpanded] = useState(false);
    return <div>
        <Card render={<button type="button" />} interaction="disclosure" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          <span>Choose a prompt</span>
        </Card>
        {expanded && <p>Start from a recipe brief or a finished product.</p>}
      </div>;
  }
}`,...d.parameters?.docs?.source},description:{story:"The button owns disclosure state. Focus and selection remain visible together.",...d.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <Card>
      <CardHeader size="compact">
        <CardTitle size="compact" render={<h2 />}>
          Workspace access
        </CardTitle>
      </CardHeader>
    </Card>
}`,...j.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Card>
      <CardHeader bottomInset="compact">
        <CardTitle render={<h3 />}>Resources</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>Browse ingredients and equipment.</CardDescription>
      </CardContent>
    </Card>
}`,...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Card appearance="outlined">
      <CardHeader size="compact" appearance="tinted">
        <CardTitle>Batch size</CardTitle>
      </CardHeader>
      <CardContent>20 kg</CardContent>
    </Card>
}`,...f.parameters?.docs?.source}}};const Re=["Playground","CompactHeaders","Muted","Amber","Blue","Mint","Rose","IngredientRules","Outlined","Flat","Disclosure","CompactTitle","ShortBottomInset","TintedHeading"];export{m as Amber,l as Blue,o as CompactHeaders,j as CompactTitle,d as Disclosure,C as Flat,i as IngredientRules,u as Mint,p as Muted,x as Outlined,c as Playground,h as Rose,g as ShortBottomInset,f as TintedHeading,Re as __namedExportsOrder,Oe as default};

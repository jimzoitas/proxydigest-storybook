import{j as e,r as b}from"./iframe-CS3kSfm4.js";import{C as a,a as h,b as f,d as C,c as S,e as y}from"./card-CQC8o_mJ.js";import{B as g}from"./button-DedoYbun.js";import{a as E,b as z}from"./detail-workspace-Bgs123eG.js";import{S as k}from"./sliders-horizontal-lMSsZB0M.js";import{P as D}from"./pencil-Bb7nO_oT.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-Dq9xfSSj.js";import"./useRenderElement-9gsvmruX.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./indicator-Bpy9eehD.js";import"./Button-BPazXtge.js";import"./useButton-YFNugRXZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BxyFeXel.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-7Xl2bO6j.js";import"./createLucideIcon-BkL0hUNu.js";import"./tabs-rail-BwqP4WnC.js";import"./page-header-surface-CZ295HHy.js";import"./text-BiltemyS.js";import"./tooltip-BqQ7hfEh.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CS-3e1d1.js";import"./ReactStore-ptmNBKyU.js";import"./index-9EZoFpgR.js";import"./index-_S8MUjfu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BmLHy4pd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Dnk8TNoh.js";import"./with-selector-BPtE8txf.js";import"./FloatingRootStore-Cig8HuzD.js";import"./useOpenChangeComplete-XPl8W6Kt.js";import"./useAnimationFrame-D2iwu7vL.js";import"./useOnMount-CxZ_zbKU.js";import"./useTimeout-Ctqf9_Zz.js";import"./useTransitionStatus--zUaM00B.js";import"./store-CoeZZcVH.js";import"./useValueAsRef-D4chax2g.js";import"./useBaseUiId-GI3z-vzD.js";import"./safePolygon-Ckjulq_G.js";import"./useFocus-DNougcQA.js";import"./usePopupHandleStore-C1p3y1cE.js";import"./FloatingPortalLite-sjtz-LV5.js";import"./usePositioner-CwHUaWLd.js";import"./DirectionContext-D40uWz50.js";import"./separator-EmlBAWCc.js";import"./Separator-ClnKk6zx.js";const Te={title:"Design System Package/Card",component:a,parameters:{controls:{include:["children","appearance","surface"]}},args:{children:"Related recipe information.",appearance:"raised"},argTypes:{children:{control:"text"},appearance:{control:"inline-radio",options:["raised","outlined","flat"]},surface:{control:"inline-radio",options:["raised","muted","amber","blue","mint","rose"]}},render:({children:s,...r})=>e.jsxs(a,{...r,className:"pf-card-story-frame",children:[e.jsxs(h,{children:[e.jsx(f,{render:e.jsx("h2",{}),children:"Oat drink"}),e.jsx(C,{children:"Recipe overview"})]}),e.jsx(S,{children:s}),e.jsx(y,{children:e.jsx(g,{children:"Open recipe"})})]})},i={},t={render:()=>e.jsxs(E,{children:[e.jsx(a,{appearance:"outlined",children:e.jsx(h,{size:"compact",children:e.jsx(f,{render:e.jsx("h2",{}),children:"Photos"})})}),e.jsx(a,{appearance:"outlined",children:e.jsx(h,{size:"compact",children:e.jsx(z,{actions:e.jsxs(e.Fragment,{children:[e.jsxs(g,{size:"small",emphasis:"secondary","aria-label":"Optimize",title:"Optimize",children:[e.jsx(k,{}),e.jsx("span",{"data-card-action-label":!0,children:"Optimize"})]}),e.jsxs(g,{size:"small",emphasis:"secondary","aria-label":"Edit description",title:"Edit description",children:[e.jsx(D,{}),e.jsx("span",{"data-card-action-label":!0,children:"Edit description"})]})]}),children:e.jsx(f,{render:e.jsx("h2",{}),children:"About"})})})})]})},c={args:{surface:"muted"}},d={args:{surface:"amber"}},p={args:{surface:"blue"}},m={args:{surface:"mint"}},l={args:{surface:"rose"}},o={render:()=>e.jsx(e.Fragment,{children:[["mint","Must include"],["rose","Must not include"],["amber","Exclude major allergens"]].map(([s,r])=>e.jsx(a,{surface:s,className:"pf-card-story-frame",children:e.jsx(h,{children:e.jsx(f,{render:e.jsx("h2",{}),children:r})})},s))})},u={args:{appearance:"outlined"}},x={args:{appearance:"flat"}},n={render:function(){const[r,j]=b.useState(!1);return e.jsxs("div",{children:[e.jsx(a,{render:e.jsx("button",{type:"button"}),interaction:"disclosure","aria-expanded":r,onClick:()=>j(!r),children:e.jsx("span",{children:"Choose a prompt"})}),r&&e.jsx("p",{children:"Start from a recipe brief or a finished product."})]})}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source},description:{story:"Equal-height title and action rows. Narrow the canvas to see icon actions.",...t.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "muted"
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "amber"
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "blue"
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "mint"
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "rose"
  }
}`,...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <>
      {([["mint", "Must include"], ["rose", "Must not include"], ["amber", "Exclude major allergens"]] as const).map(([surface, label]) => <Card key={surface} surface={surface} className="pf-card-story-frame">
          <CardHeader>
            <CardTitle render={<h2 />}>{label}</CardTitle>
          </CardHeader>
        </Card>)}
    </>
}`,...o.parameters?.docs?.source},description:{story:"Editable rules use full light tints and softened dark tints. Read-only rules use the default surface.",...o.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "outlined"
  }
}`,...u.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "flat"
  }
}`,...x.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: function DisclosureExample() {
    const [expanded, setExpanded] = useState(false);
    return <div>
        <Card render={<button type="button" />} interaction="disclosure" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          <span>Choose a prompt</span>
        </Card>
        {expanded && <p>Start from a recipe brief or a finished product.</p>}
      </div>;
  }
}`,...n.parameters?.docs?.source},description:{story:"The button owns disclosure state. Focus and selection remain visible together.",...n.parameters?.docs?.description}}};const He=["Playground","CompactHeaders","Muted","Amber","Blue","Mint","Rose","IngredientRules","Outlined","Flat","Disclosure"];export{d as Amber,p as Blue,t as CompactHeaders,n as Disclosure,x as Flat,o as IngredientRules,m as Mint,c as Muted,u as Outlined,i as Playground,l as Rose,He as __namedExportsOrder,Te as default};

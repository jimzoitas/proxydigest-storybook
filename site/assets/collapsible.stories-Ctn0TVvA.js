import{j as e,r as g}from"./iframe-FUMz6OG1.js";import{c as v}from"./cn-M6QGW1UD.js";import{C as f}from"./chevron-down-H5yctXqP.js";import{C as x,a as d,b as O}from"./CollapsiblePanel-CBtoW_9-.js";import{B as w}from"./button-C4MLAymb.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-DuD5w5Tt.js";import"./useIsoLayoutEffect-ITxlB06v.js";import"./useRenderElement-BjAF7kKr.js";import"./useCollapsiblePanel-FL5EzbO6.js";import"./useControlled-BslP20PA.js";import"./useBaseUiId-C6fi_R8g.js";import"./reason-parts-DdtDrN12.js";import"./useTransitionStatus-BM6Z4C5O.js";import"./useAnimationFrame-DAbDC2qy.js";import"./useOnMount-DUvEehdB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Bq7S0BSF.js";import"./useValueAsRef-C57qdzJ0.js";import"./useOpenChangeComplete-BV53CWPA.js";import"./index-CVg8ps2b.js";import"./index-DqINSmE4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BstOWMYH.js";import"./indicator-CuT3fS5M.js";import"./Button-Df_CX3gp.js";import"./loader-circle-CAhwvBXE.js";const l=x,y=d,c=O;function m({children:a,className:t,expandLabel:n,collapseLabel:r,...u}){return e.jsx(d,{...u,className:v("pf-collapsible-header-trigger",t),render:(h,b)=>e.jsxs("button",{...h,children:[e.jsx("span",{children:a})," ",e.jsxs("span",{className:"pf-collapsible-header-action",children:[e.jsx("span",{children:b.open?r:n}),e.jsx(f,{className:"pf-collapsible-header-chevron","aria-hidden":"true",size:"1em"})]})]})})}m.__docgenInfo={description:"One full-width button with a title and an action that follows the panel state.",methods:[],displayName:"CollapsibleHeaderTrigger",props:{className:{required:!1,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:"A non-interactive title for the region."},expandLabel:{required:!0,tsType:{name:"string"},description:"Translated action shown when the panel is closed."},collapseLabel:{required:!0,tsType:{name:"string"},description:"Translated action shown when the panel is open."}}};const{expect:o,userEvent:p,within:C}=__STORYBOOK_MODULE_TEST__,ee={title:"Design System Package/Collapsible",component:l,parameters:{controls:{include:["defaultOpen","disabled"]},docs:{description:{component:"Use CollapsibleTrigger for a composed control or CollapsibleHeaderTrigger for a full-width header. Provide translated expandLabel and collapseLabel strings. Keep a collapsed summary outside CollapsibleContent."}}},args:{defaultOpen:!1,disabled:!1},argTypes:{defaultOpen:{control:"boolean"},disabled:{control:"boolean"}},render:a=>e.jsxs(l,{...a,children:[e.jsx(y,{render:e.jsx(w,{emphasis:"tertiary"}),children:"Show details"}),e.jsx(c,{children:"Optional recipe details"})]},String(a.defaultOpen))},i={};function T({defaultOpen:a=!0,disabled:t=!1}){const[n,r]=g.useState(a);return e.jsxs(l,{open:n,onOpenChange:r,disabled:t,children:[e.jsx(m,{expandLabel:"Expand",collapseLabel:"Collapse",children:"Overview"}),e.jsx(c,{children:"Batch summary and cost analysis"}),!n&&e.jsx("span",{children:"Yield 92%"})]})}const s={args:{defaultOpen:!0},render:({defaultOpen:a,disabled:t})=>e.jsx(T,{defaultOpen:a,disabled:t},String(a)),play:async({canvasElement:a,args:t})=>{const n=C(a),r=n.getByRole("button",{name:/Overview/});t.disabled||(await p.click(r),await o(r).toHaveAccessibleName(t.defaultOpen?"Overview Expand":"Overview Collapse"),await o(n.getByText(t.defaultOpen?"Yield 92%":"Batch summary and cost analysis")).toBeVisible(),await p.keyboard("{Enter}"),await o(r).toHaveAttribute("aria-expanded",String(t.defaultOpen)),r.blur())}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  },
  render: ({
    defaultOpen,
    disabled
  }) => <OverviewExample key={String(defaultOpen)} defaultOpen={defaultOpen} disabled={disabled} />,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const header = canvas.getByRole("button", {
      name: /Overview/
    });
    if (args.disabled) return;
    await userEvent.click(header);
    await expect(header).toHaveAccessibleName(args.defaultOpen ? "Overview Expand" : "Overview Collapse");
    await expect(canvas.getByText(args.defaultOpen ? "Yield 92%" : "Batch summary and cost analysis")).toBeVisible();
    await userEvent.keyboard("{Enter}");
    await expect(header).toHaveAttribute("aria-expanded", String(args.defaultOpen));
    header.blur();
  }
}`,...s.parameters?.docs?.source},description:{story:"The host keeps the compact summary available when the detail panel closes.",...s.parameters?.docs?.description}}};const ae=["Playground","OverviewHeader"];export{s as OverviewHeader,i as Playground,ae as __namedExportsOrder,ee as default};

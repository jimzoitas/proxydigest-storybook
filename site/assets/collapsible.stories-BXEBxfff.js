import{j as e,r as g}from"./iframe-BEV99J4v.js";import{c as v}from"./cn-M6QGW1UD.js";import{C as f}from"./chevron-down-CRw8F3lt.js";import{C as x,a as d,b as O}from"./CollapsiblePanel-DGVydfhm.js";import{B as w}from"./button-D7QDdDrx.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-QzCWdexp.js";import"./useIsoLayoutEffect-BWe8hBau.js";import"./useRenderElement-Be_yXVG8.js";import"./useCollapsiblePanel-CHHmL_vC.js";import"./useControlled-DB9CvJjX.js";import"./useBaseUiId-DyqorJSx.js";import"./reason-parts-Ce9NYsGn.js";import"./useTransitionStatus-DOmbJiKg.js";import"./useAnimationFrame-oxo6o4pR.js";import"./useOnMount-C2YY0QZ-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-D2ONoCO9.js";import"./useValueAsRef-DL8V_dig.js";import"./useOpenChangeComplete-Dlou8MnR.js";import"./index-hjlM5taA.js";import"./index-DBGqb66k.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-D1fECkXq.js";import"./indicator-D68EOK2W.js";import"./Button-CivRYL_h.js";import"./loader-circle-BrCIvTd5.js";const l=x,y=d,c=O;function m({children:a,className:t,expandLabel:n,collapseLabel:r,...u}){return e.jsx(d,{...u,className:v("pf-collapsible-header-trigger",t),render:(h,b)=>e.jsxs("button",{...h,children:[e.jsx("span",{children:a})," ",e.jsxs("span",{className:"pf-collapsible-header-action",children:[e.jsx("span",{children:b.open?r:n}),e.jsx(f,{className:"pf-collapsible-header-chevron","aria-hidden":"true",size:"1em"})]})]})})}m.__docgenInfo={description:"One full-width button with a title and an action that follows the panel state.",methods:[],displayName:"CollapsibleHeaderTrigger",props:{className:{required:!1,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:"A non-interactive title for the region."},expandLabel:{required:!0,tsType:{name:"string"},description:"Translated action shown when the panel is closed."},collapseLabel:{required:!0,tsType:{name:"string"},description:"Translated action shown when the panel is open."}}};const{expect:o,userEvent:p,within:C}=__STORYBOOK_MODULE_TEST__,ee={title:"Design System Package/Collapsible",component:l,parameters:{controls:{include:["defaultOpen","disabled"]},docs:{description:{component:"Use CollapsibleTrigger for a composed control or CollapsibleHeaderTrigger for a full-width header. Provide translated expandLabel and collapseLabel strings. Keep a collapsed summary outside CollapsibleContent."}}},args:{defaultOpen:!1,disabled:!1},argTypes:{defaultOpen:{control:"boolean"},disabled:{control:"boolean"}},render:a=>e.jsxs(l,{...a,children:[e.jsx(y,{render:e.jsx(w,{emphasis:"tertiary"}),children:"Show details"}),e.jsx(c,{children:"Optional recipe details"})]},String(a.defaultOpen))},i={};function T({defaultOpen:a=!0,disabled:t=!1}){const[n,r]=g.useState(a);return e.jsxs(l,{open:n,onOpenChange:r,disabled:t,children:[e.jsx(m,{expandLabel:"Expand",collapseLabel:"Collapse",children:"Overview"}),e.jsx(c,{children:"Batch summary and cost analysis"}),!n&&e.jsx("span",{children:"Yield 92%"})]})}const s={args:{defaultOpen:!0},render:({defaultOpen:a,disabled:t})=>e.jsx(T,{defaultOpen:a,disabled:t},String(a)),play:async({canvasElement:a,args:t})=>{const n=C(a),r=n.getByRole("button",{name:/Overview/});t.disabled||(await p.click(r),await o(r).toHaveAccessibleName(t.defaultOpen?"Overview Expand":"Overview Collapse"),await o(n.getByText(t.defaultOpen?"Yield 92%":"Batch summary and cost analysis")).toBeVisible(),await p.keyboard("{Enter}"),await o(r).toHaveAttribute("aria-expanded",String(t.defaultOpen)),r.blur())}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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

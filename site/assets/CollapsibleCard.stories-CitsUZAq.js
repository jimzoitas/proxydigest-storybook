import{j as t,r as p}from"./iframe-BpxSNXQT.js";/* empty css                      */import{B as h}from"./button-l06hDKog.js";import{C as d}from"./CollapsibleCard-S6eGP6Kb.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BfVraWn5.js";import"./useRender-Dw_dWoCy.js";import"./useRenderElement-CGZ87hWy.js";import"./Indicator-DBNcB3hx.js";import"./cn-a2cGjBH1.js";import"./Button-DRGRZgJt.js";import"./useButton-DFnQYdAn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BJw6S96n.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-y2Q1si9w.js";import"./createLucideIcon-BylC0M_6.js";import"./Typography-DyBK1T1O.js";import"./tooltip-WnyUsUF-.js";/* empty css                 */import"./overlay-anchored-B-_8F0xh.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-5orTJ1ZA.js";import"./ReactStore-Buf1Tid8.js";import"./index-DmhWoqyk.js";import"./index-m89MAQQK.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C0n-s-0x.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DSEutR6f.js";import"./with-selector-BgzkUca2.js";import"./FloatingRootStore-CoqoZcJf.js";import"./useOpenChangeComplete-CZh81ZkJ.js";import"./useAnimationFrame-Bli3zfnv.js";import"./useOnMount-C5ZXo0Bq.js";import"./useTimeout-CsJyzOQ2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BKLD2Kqr.js";import"./store-Cj29hcZT.js";import"./useValueAsRef-dOjnuUFR.js";import"./useBaseUiId-_JTArf0L.js";import"./safePolygon-Dn8OyZ-c.js";import"./useFocus-BK5dQJaL.js";import"./usePopupHandleStore-DTUnkvuR.js";import"./FloatingPortalLite-oh7qJayn.js";import"./usePositioner-DqwQV4rT.js";import"./DirectionContext-B4RKPy2U.js";import"./as-child-button-CTP-7PDq.js";import"./overlay-events-BHlGXUuM.js";/* empty css                            */import"./PopoverPopup-RHy2kXSo.js";import"./useTriggerFocusGuards-DhWiZq5m.js";import"./useOpenInteractionType-DFOpZIGY.js";import"./useValueChanged-CdUjMCT8.js";import"./inertValue-Brx5O4FU.js";import"./useTriggerSwitchTransition-DKLYcWpy.js";import"./useAnchoredPopupScrollLock-DtKRXKc_.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CPKIbBWt.js";import"./PreviewCardPopup-CFLAPaWZ.js";import"./use-group-length-waUaL0Mk.js";import"./useTranslation-CN1HLCgM.js";import"./chevron-down-6Agat3rB.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    collapsible: false,
    open: false
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: <div>
        <strong>Specification</strong>
        <p className="pf-story-note">Custom header content</p>
      </div>
  },
  argTypes: {
    title: {
      control: false
    }
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <CollapsibleCard {...args} open={undefined} defaultOpen={false} />
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Add item"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Header action selected. Body is visible.");
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle formula details"
    }));
    await expect(canvas.queryByText("Ingredients and specifications appear in the body.")).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle formula details"
    }));
    await expect(canvas.getByText("Ingredients and specifications appear in the body.")).toBeVisible();
  }
}`,...l.parameters?.docs?.source}}};const He=["Playground","InitiallyCollapsed","StaticCard","CustomHeader","Uncontrolled","IndependentActions"];export{s as CustomHeader,l as IndependentActions,r as InitiallyCollapsed,a as Playground,n as StaticCard,i as Uncontrolled,He as __namedExportsOrder,_e as default};

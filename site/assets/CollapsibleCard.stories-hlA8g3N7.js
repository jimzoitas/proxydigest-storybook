import{j as t,r as p}from"./iframe-B7IXMWwg.js";/* empty css                      */import{B as h}from"./button-pqSN5u-B.js";import{C as d}from"./CollapsibleCard-Cg6Eqhm2.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CCPaPu1y.js";import"./useRender-CO_zsSq4.js";import"./useRenderElement-CqUEyVHp.js";import"./Indicator-BUz957UP.js";import"./cn-a2cGjBH1.js";import"./Button-CTlnC0G_.js";import"./useButton-BjxGNfbt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dz4mrs7I.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-WCiwWXO5.js";import"./createLucideIcon-BasYUFmS.js";import"./Typography-CkP2Mxe0.js";import"./tooltip-CLCqt0Xj.js";/* empty css                 */import"./overlay-anchored-Dmvq4kHd.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-BYF_FbCe.js";import"./ReactStore-BeAJZISV.js";import"./index-Bq5H0S8f.js";import"./index-CMbNDnbA.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DfEDQ4pH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DDv5TfVw.js";import"./with-selector-CTXqf21p.js";import"./FloatingRootStore-tfsrM9_y.js";import"./useOpenChangeComplete-BA6poHOd.js";import"./useAnimationFrame-A0KrBL7n.js";import"./useOnMount-B6H1YElu.js";import"./useTimeout-mrhg2LMr.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CCn15hfg.js";import"./store-B98-6tlw.js";import"./useValueAsRef-CWQE_d3t.js";import"./useBaseUiId-CZXOX6yR.js";import"./safePolygon-ClMAk9t7.js";import"./useFocus-B4Uiz2DC.js";import"./usePopupHandleStore-CQCOiGMH.js";import"./FloatingPortalLite-B8bQKbM0.js";import"./usePositioner-B147A8Ii.js";import"./DirectionContext-Dc4Jy2Ff.js";import"./as-child-button-BMnh2rLI.js";import"./overlay-events-nx_zyjr6.js";/* empty css                            */import"./PopoverPopup-BXPt0MpT.js";import"./useTriggerFocusGuards-CQGYni5L.js";import"./useOpenInteractionType-BsRzFlAH.js";import"./useValueChanged-DgNTcbeq.js";import"./inertValue-C4lxd5IC.js";import"./useTriggerSwitchTransition-8Ro3kQvs.js";import"./useAnchoredPopupScrollLock-XDnOOSfx.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DSsqTgBz.js";import"./PreviewCardPopup-D7NVAAOE.js";import"./use-group-length-DUwYE6aj.js";import"./useTranslation-CIkD-zo7.js";import"./chevron-down-BpU-ijxo.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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

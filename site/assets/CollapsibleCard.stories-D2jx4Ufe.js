import{j as t,r as p}from"./iframe-Drn7hyHy.js";/* empty css                      */import{B as h}from"./button-BE1htXVo.js";import{C as d}from"./CollapsibleCard-CUsxAcSe.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C2We7RL-.js";import"./useRender-B4gyvpTx.js";import"./useRenderElement-Bg0k3Fo8.js";import"./Indicator-DvZQM9Al.js";import"./cn-a2cGjBH1.js";import"./Button-BMkS5wRI.js";import"./useButton-DlXV7hyX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BxfORxBT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BqnJySvv.js";import"./createLucideIcon-pBB3pTSO.js";import"./Typography-DmXI_RdD.js";import"./tooltip-C0uSpsvI.js";/* empty css                 */import"./overlay-anchored-H0lza-n9.js";import"./numeric-defaults-DiayYBSE.js";import"./TooltipProvider-DbK2Wj7L.js";import"./ReactStore-C9CS-M-B.js";import"./index-B5tH0gcg.js";import"./index-DnZfYlZZ.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C2xs1faM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DWSxy1h6.js";import"./with-selector--Ab7C_OP.js";import"./FloatingRootStore-DL_sGpmT.js";import"./useOpenChangeComplete-DX24TP8j.js";import"./useAnimationFrame-DjvwBZtr.js";import"./useOnMount-B0erdX5F.js";import"./useTimeout-DllDLusv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-eNBFq3yi.js";import"./store-NsX_HItp.js";import"./useValueAsRef-BeL2Wele.js";import"./useBaseUiId-BsoioPR9.js";import"./safePolygon-Lsx_vXUk.js";import"./useFocus-DRRW8BMv.js";import"./usePopupHandleStore-DAlqlCQl.js";import"./FloatingPortalLite-Buc1yqO5.js";import"./usePositioner-BOXwaOPz.js";import"./DirectionContext-C0qGcAYo.js";import"./as-child-button-D4T9mz-I.js";import"./overlay-events-CYr_3mVn.js";/* empty css                            */import"./PopoverPopup-CMe7pn-k.js";import"./useTriggerFocusGuards-DZwVFKja.js";import"./useOpenInteractionType-CkuY8Etk.js";import"./useValueChanged-CGqJW5GD.js";import"./inertValue-B_C88sW4.js";import"./useTriggerSwitchTransition-CZGW-74V.js";import"./useAnchoredPopupScrollLock-CjYZDKiP.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D5cudOx9.js";import"./PreviewCardPopup-D09lg3E6.js";import"./use-group-length-BOh_F-CN.js";import"./useTranslation-CVussIuC.js";import"./chevron-down-e6b0yNOH.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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

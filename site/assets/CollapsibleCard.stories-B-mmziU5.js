import{j as t,r as p}from"./iframe-CxMNS0z3.js";/* empty css                      */import{B as h}from"./button-BQiQIkqe.js";import{C as d}from"./CollapsibleCard-lscqsrNy.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BHO6e7tX.js";import"./useRender-CYjk-AYB.js";import"./useRenderElement-CgYAsuUV.js";import"./Indicator-BmIJK1Qa.js";import"./cn-a2cGjBH1.js";import"./Button-D9A7k9aL.js";import"./useButton-DGiXYbLq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B2xhW-0j.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DXuQekBy.js";import"./createLucideIcon-BsY0jMre.js";import"./Typography-DIPC8HFj.js";import"./tooltip-X9UKWQ-E.js";/* empty css                 */import"./overlay-anchored-Ba_1V9e-.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-BR_qI9so.js";import"./ReactStore-DhIgWMua.js";import"./index-ChcImvTB.js";import"./index-Bngh0eIE.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-qUYcxbDA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D8oP--6Y.js";import"./with-selector-Gz6l-z8w.js";import"./FloatingRootStore-bM7EO3w8.js";import"./useOpenChangeComplete-BeeZAv_n.js";import"./useAnimationFrame-DXcfQs-b.js";import"./useOnMount-WXmU5W0J.js";import"./useTimeout-DMUjiaUI.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CKY99hN-.js";import"./store-Dv-0Ud73.js";import"./useValueAsRef-BdGTOPDv.js";import"./useBaseUiId-8hmoI5rs.js";import"./safePolygon-DhurTLNN.js";import"./useFocus-K0-XQ60Z.js";import"./usePopupHandleStore-86xTFU0y.js";import"./FloatingPortalLite-cICV-_R-.js";import"./usePositioner-BZ-KSxyM.js";import"./DirectionContext-BI67QbEh.js";import"./as-child-button-BqGqYeNy.js";import"./overlay-events-DOmGMzdx.js";/* empty css                            */import"./PopoverPopup-Bcv8R_OS.js";import"./useTriggerFocusGuards-BbyHrLRU.js";import"./useOpenInteractionType-DiW4U81R.js";import"./useValueChanged-DP45LKBw.js";import"./inertValue-Cq6e9KXu.js";import"./useTriggerSwitchTransition-9Oi0HNY9.js";import"./useAnchoredPopupScrollLock-n2-Xu38f.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DMPz2yG4.js";import"./PreviewCardPopup-BAB5D6hB.js";import"./use-group-length-DuQJCjg9.js";import"./useTranslation-DNsUW9bx.js";import"./chevron-down-Cd4KQcVk.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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

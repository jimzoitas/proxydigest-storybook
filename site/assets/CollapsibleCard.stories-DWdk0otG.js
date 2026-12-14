import{j as t,r as p}from"./iframe-jve9Pu0q.js";/* empty css                      */import{B as h}from"./button-oQUC5Jag.js";import{C as d}from"./CollapsibleCard-CXzbZv6u.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BSc4bHms.js";import"./useRender-CDs6biXw.js";import"./useRenderElement-BHqAHJjv.js";import"./Indicator-B8bVZcyY.js";import"./cn-a2cGjBH1.js";import"./Button-C_TQobuz.js";import"./useButton-CwYGBINW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BC9DXgka.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-ZXwGFQQ3.js";import"./createLucideIcon-Cj2Mynct.js";import"./Typography-CPPyUeP-.js";import"./tooltip-CQdl0IRI.js";/* empty css                 */import"./overlay-anchored-Bszo6j9S.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-D6q1fI9o.js";import"./ReactStore-BCHqcUOL.js";import"./index-BYSaBFPD.js";import"./index-CyBWtUNN.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Do_YNQBx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DisDdoHF.js";import"./with-selector-CLO-AeN0.js";import"./FloatingRootStore-CijrHbog.js";import"./useOpenChangeComplete-FENgqsuh.js";import"./useAnimationFrame-vrLphIRF.js";import"./useOnMount-BoXfpqZb.js";import"./useTimeout-Dhkz-kFp.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CiOv9yrS.js";import"./store-Dty84b5r.js";import"./useValueAsRef-DAVg6rp-.js";import"./useBaseUiId-BJYiMLHG.js";import"./safePolygon-CQpRGe3N.js";import"./useFocus-BZ1_W_sC.js";import"./usePopupHandleStore-IapgAn3m.js";import"./FloatingPortalLite-Cjo-1t97.js";import"./usePositioner-CCNY3WPH.js";import"./DirectionContext-Dudq5Cuf.js";import"./as-child-button-CSmvNT-R.js";import"./overlay-events-GaC67qQs.js";/* empty css                            */import"./PopoverPopup-Dim7S2UJ.js";import"./useTriggerFocusGuards-DqBwBvBz.js";import"./useOpenInteractionType-Dxw2WJ0V.js";import"./useValueChanged-Dc5u8lvz.js";import"./inertValue-CR8WLlFh.js";import"./useTriggerSwitchTransition-C1Z8yMk_.js";import"./useAnchoredPopupScrollLock-0Oj-tybl.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-PmCTvg9Z.js";import"./PreviewCardPopup-bKYoXd0F.js";import"./use-group-length-DYSJ5k4B.js";import"./useTranslation-DVKForU0.js";import"./chevron-down-CymaWh6P.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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

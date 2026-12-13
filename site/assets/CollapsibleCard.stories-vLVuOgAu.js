import{j as t,r as p}from"./iframe-DSBlVsdd.js";/* empty css                      */import{B as h}from"./button-B0cWuG-O.js";import{C as d}from"./CollapsibleCard-BGhUTSIT.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CSoCbq4f.js";import"./useRender-C8VoL5ca.js";import"./useRenderElement-DaemTGC-.js";import"./Indicator-C330mIdP.js";import"./cn-a2cGjBH1.js";import"./Button-DhKp58Qp.js";import"./useButton-bywwXgLg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-N2O5Q6ma.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Brl3NgQ3.js";import"./createLucideIcon-3LlaHaDx.js";import"./Typography-Dda2SH9S.js";import"./tooltip-C-rfUFbd.js";/* empty css                 */import"./overlay-anchored-C_UY-1Hl.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-DcTCq-rv.js";import"./ReactStore-VDJFEDQB.js";import"./index-C9dlOU84.js";import"./index-CMJYfz5U.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-PRaFrkBu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-u83oS6O1.js";import"./with-selector-2q6xPoVw.js";import"./FloatingRootStore-R3R9gDoI.js";import"./useOpenChangeComplete-BlXnXrUA.js";import"./useAnimationFrame-DgPJ8S80.js";import"./useOnMount-DjVxe8j-.js";import"./useTimeout-EDNHkg4E.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-oMmTXyce.js";import"./store-BGKfuUqf.js";import"./useValueAsRef-CiaYxANv.js";import"./useBaseUiId-BKOXeksE.js";import"./safePolygon-CV7GmAWG.js";import"./useFocus-D92HrWSp.js";import"./usePopupHandleStore-BZTuKvIe.js";import"./FloatingPortalLite-Dac1osWJ.js";import"./usePositioner-C2LXMNxA.js";import"./DirectionContext-FvMcCCQW.js";import"./as-child-button-DQwySOkT.js";import"./overlay-events-CK_NH17w.js";/* empty css                            */import"./PopoverPopup-3012KAaT.js";import"./useTriggerFocusGuards-Tl0oAaDS.js";import"./useOpenInteractionType-Cei9atMq.js";import"./useValueChanged-C1bOaABk.js";import"./inertValue-CjnH6TKm.js";import"./useTriggerSwitchTransition-BkJfriRh.js";import"./useAnchoredPopupScrollLock-BEa0IJoy.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BFnezDBT.js";import"./PreviewCardPopup-B4kLpX8y.js";import"./use-group-length-BTFJDgwE.js";import"./useTranslation-Bo-dQeTM.js";import"./chevron-down-n5Yya_sH.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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

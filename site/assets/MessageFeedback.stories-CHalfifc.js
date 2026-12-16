import{r as v,j as r}from"./iframe-FUMz6OG1.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BGnawEt-.js";import{B}from"./button-CexATdp1.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-DXUuLSPi.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DULM1ASq.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BY5BpYBm.js";import"./dialog-B0tlWwbt.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BlHLeIcg.js";import"./overlay-events-NERjO7DB.js";import"./as-child-button-DRI-eByv.js";import"./AlertDialogTrigger-CZAfeENr.js";import"./DialogTrigger-BtwW5-6R.js";import"./useIsoLayoutEffect-ITxlB06v.js";import"./useRenderElement-BjAF7kKr.js";import"./useOpenInteractionType-CszOAB_Z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Bq7S0BSF.js";import"./useOnMount-DUvEehdB.js";import"./useAnimationFrame-DAbDC2qy.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DX-rIyff.js";import"./index-CVg8ps2b.js";import"./index-DqINSmE4.js";import"./reason-parts-DdtDrN12.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-gU0P9MXS.js";import"./with-selector-Cb6pDRVW.js";import"./useValueAsRef-C57qdzJ0.js";import"./FloatingRootStore-CIRtJOE6.js";import"./useOpenChangeComplete-BV53CWPA.js";import"./useTransitionStatus-BM6Z4C5O.js";import"./useValueChanged-CmzciZTt.js";import"./store-DT3L07VD.js";import"./useButton-BstOWMYH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-C6fi_R8g.js";import"./composite-DrRmP47D.js";import"./inertValue-D1kwPKlQ.js";import"./usePopupHandleStore-CjSL4uXt.js";import"./DialogRoot-B8d3d7LE.js";import"./x-UTRApfpW.js";import"./createLucideIcon-DuD5w5Tt.js";import"./popover-BF_gmVrp.js";import"./overlay-anchored-BkWzyNTK.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-B9U5gU9m.js";import"./useRender-Bdl8YDFg.js";import"./TooltipProvider-Do4HHi6x.js";import"./safePolygon-C6rZsu54.js";import"./useFocus-D-7JQO1z.js";import"./FloatingPortalLite-DV4T0m8R.js";import"./usePositioner-DhY7l7ph.js";import"./DirectionContext-4ufRm6LT.js";import"./PopoverPopup-C5nbjXCJ.js";import"./useTriggerFocusGuards-DuaaI8Xp.js";import"./useTriggerSwitchTransition-BhqYIERP.js";import"./useAnchoredPopupScrollLock-BAuTIphF.js";import"./ToolbarRootContext-CYHCKeJw.js";import"./PreviewCardPopup-vXcT74p1.js";import"./use-group-length-CvYB5Qyl.js";import"./thumbs-up-Ba2jw6lx.js";import"./ban-CekrJT8L.js";import"./index-B8k91cqS.js";import"./Indicator-CFuwPfZz.js";import"./Button-Df_CX3gp.js";import"./loader-circle-CAhwvBXE.js";import"./index-BQtWxsvZ.js";import"./helpers-mkmaiVe0.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D0dIqzcz.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C5NU7Imm.js";import"./scale-B4rYxmve.js";import"./flask-conical-CsiFZuGd.js";import"./square-pen-av9GcFge.js";import"./index-Br_Ig0k3.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Positive feedback"
    }));
    await userEvent.click(within(document.body).getByRole("button", {
      name: getFeedbackOptions(args.scope, "positive")[0].label
    }));
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await userEvent.click(c.getByRole("button", {
      name: "Clear local feedback"
    }));
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeEnabled();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const button = c.getByRole("button", {
      name: "Positive feedback"
    });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "negative"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    pending: true
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await expect(c.getByRole("button", {
      name: "Negative feedback"
    })).toBeDisabled();
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    scope: WebSocketScopeSchema.enum.regulatory_agent
  }
}`,...u.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  }
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const mt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,mt as __namedExportsOrder,pt as default};

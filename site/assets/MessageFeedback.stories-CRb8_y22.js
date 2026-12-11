import{r as v,j as r}from"./iframe-zfeMCeQO.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CKyG0anV.js";import{B}from"./button-CzpKqr-9.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-Bo_-py5W.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BzqQeW4w.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-C4Ck8haA.js";import"./dialog-CJk32rJt.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DCl3_Fyo.js";import"./overlay-events-DgOnciFZ.js";import"./as-child-button-DZaFIqKt.js";import"./AlertDialogTrigger-D_8ywFqf.js";import"./DialogTrigger-Bf1504C-.js";import"./useIsoLayoutEffect-lsIT1VoJ.js";import"./useRenderElement-B6WIWWUA.js";import"./useOpenInteractionType-r3akDqz5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DBmYEyHS.js";import"./useOnMount-CDOjrfi0.js";import"./useAnimationFrame-C2KrDMnx.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CINsi6-p.js";import"./index-DQ7cSNtn.js";import"./index-DgfIOGks.js";import"./reason-parts-B5PhrFQh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DcJZltjV.js";import"./with-selector-C6bsjJA2.js";import"./useValueAsRef-75i4NIWf.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DAwZeNL5.js";import"./useOpenChangeComplete-C7-6S9NG.js";import"./useTransitionStatus-DV1Gu-C7.js";import"./useValueChanged-Cgv0m62H.js";import"./store-D8pH9lMn.js";import"./useButton-CaWK90hu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-0ZuXUbBo.js";import"./composite-DrRmP47D.js";import"./inertValue-C3XFVP4-.js";import"./usePopupHandleStore-DNWHSuEt.js";import"./DialogRoot-CHpDfDve.js";import"./x-ClSZl0Qe.js";import"./createLucideIcon-LTe-CWuo.js";import"./popover-BXJOUG47.js";import"./overlay-anchored-DiiZpOFy.js";import"./numeric-defaults-ob1_9KxY.js";import"./slot-C00xcRTG.js";import"./useRender-DSUT71JG.js";import"./TooltipProvider-DiRZMaQ0.js";import"./safePolygon-aKhQaV3J.js";import"./useFocus-Csm6JID8.js";import"./FloatingPortalLite-Ch97PvFl.js";import"./usePositioner-Df7FwWqt.js";import"./DirectionContext-BPYVrXcp.js";import"./PopoverPopup-BGSPjDzV.js";import"./useTriggerFocusGuards-DLTN-O4E.js";import"./useTriggerSwitchTransition-D31aLGWX.js";import"./useAnchoredPopupScrollLock-S9Fja9QF.js";import"./ToolbarRootContext-BKHwi59G.js";import"./PreviewCardPopup-BJfITki9.js";import"./use-group-length-A2vxOMeF.js";import"./thumbs-up-DA1Tq5_O.js";import"./ban-DGG5WzyX.js";import"./index-B8k91cqS.js";import"./Indicator-CP6GSsak.js";import"./Button-Ds7GrcJ-.js";import"./loader-circle-DIB4jhkl.js";import"./index-BQtWxsvZ.js";import"./helpers-DZ4u1jVY.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CYTR785n.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C9PZTKXn.js";import"./scale-BiABqcH2.js";import"./flask-conical-CypM2Ipy.js";import"./square-pen-ZZep9I57.js";import"./index-BnRjwGKs.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const dt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,dt as __namedExportsOrder,mt as default};

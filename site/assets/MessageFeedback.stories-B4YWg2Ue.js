import{r as v,j as r}from"./iframe-B69oMrzx.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-2moA2gyv.js";import{B}from"./button-Cb6gaVmX.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-CiSMnPpQ.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BfxdH9-F.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BXbI_KLp.js";import"./dialog-CHIwMtf6.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BBhuZfX9.js";import"./overlay-events-DTKLzTV-.js";import"./as-child-button-BmgPW-mM.js";import"./AlertDialogTrigger-BTA4CZpn.js";import"./DialogTrigger-BXmtxNPV.js";import"./useIsoLayoutEffect-BGD7jfQk.js";import"./useRenderElement-uvKygCrS.js";import"./useOpenInteractionType-BhLFdyP-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-B20nLTnV.js";import"./useOnMount-BWVFDxbU.js";import"./useAnimationFrame-Co37yyfz.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-A4ypEhQa.js";import"./index-CV5fMyIf.js";import"./index-D94Nps8l.js";import"./reason-parts-B_hpkUhN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-w8fUjcte.js";import"./with-selector-BPxRF2t4.js";import"./useValueAsRef-riDCYBAW.js";import"./FloatingRootStore-DXyprZmF.js";import"./useOpenChangeComplete-DbTTZdbb.js";import"./useTransitionStatus-D1q0CDS-.js";import"./useValueChanged-CLMU9x5I.js";import"./store-DrVHfd9m.js";import"./useButton-08JcNsG2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Bo7VP1IA.js";import"./composite-DrRmP47D.js";import"./inertValue-C0eGclUW.js";import"./usePopupHandleStore-ByYxxVIc.js";import"./DialogRoot-BegC-cUZ.js";import"./x-Dxv7nZqv.js";import"./createLucideIcon-Bff3bk32.js";import"./popover-s8ug6qnc.js";import"./overlay-anchored-CJAlW3VO.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-DgyURsWo.js";import"./useRender-Qc0Dfvpw.js";import"./TooltipProvider-Bx6lSdQg.js";import"./safePolygon-Btba_pLt.js";import"./useFocus-B_bJ5HqB.js";import"./FloatingPortalLite-DOF1UVy0.js";import"./usePositioner-C0vLmpO8.js";import"./DirectionContext-BjzoifhI.js";import"./PopoverPopup-CzZx-7ld.js";import"./useTriggerFocusGuards-BhLJjPbb.js";import"./useTriggerSwitchTransition-tLorG-vq.js";import"./useAnchoredPopupScrollLock-BsXchED2.js";import"./ToolbarRootContext-CvYvSEgM.js";import"./PreviewCardPopup-GIJ8J4b6.js";import"./use-group-length-BuoQpfZu.js";import"./thumbs-up-CIGQBhZJ.js";import"./ban-BvVRzRUK.js";import"./index-B8k91cqS.js";import"./Indicator-Di03uPg_.js";import"./Button-BZqgqhiP.js";import"./loader-circle-BQjRs12D.js";import"./index-BQtWxsvZ.js";import"./helpers-Cw8ofPb5.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Bcw5PyaR.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Bexmh7DA.js";import"./scale-BqEiu1wo.js";import"./flask-conical-CWMWZpkI.js";import"./square-pen-BFOkZ76Y.js";import"./index-DP05Pi3M.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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

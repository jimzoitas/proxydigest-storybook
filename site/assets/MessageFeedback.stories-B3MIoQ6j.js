import{r as v,j as r}from"./iframe-BIKLhLkC.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-C_6_chnv.js";import{B}from"./button-Bd2DeZmY.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-Dpqr7qWm.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CmA6e-vj.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BIyoqJig.js";import"./dialog-DCf8695Q.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-eizapFP3.js";import"./overlay-events-B2xyk0Vh.js";import"./as-child-button-2G3tw0gc.js";import"./AlertDialogTrigger-DuXFS8hr.js";import"./DialogTrigger-TyU4H_m8.js";import"./useIsoLayoutEffect-BfyPM4y3.js";import"./useRenderElement-C1kOFS18.js";import"./useOpenInteractionType-BEm4ez0M.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CHLtYGZs.js";import"./useOnMount-BALEuz1S.js";import"./useAnimationFrame-DdPX3ZqQ.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-IUB8O15H.js";import"./index-CT5b0-Ri.js";import"./index-B8ZFGp2S.js";import"./reason-parts-BcPm8xmH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B2PCJDKa.js";import"./with-selector-C0KYnM2t.js";import"./useValueAsRef-DFXJoZxu.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CvIZ-gfy.js";import"./useOpenChangeComplete-BejOLEzM.js";import"./useTransitionStatus-BpXTImwA.js";import"./useValueChanged-BQy7zv2O.js";import"./store-DA6fZdSz.js";import"./useButton-DPGyGbSf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Br3FVq_U.js";import"./composite-DrRmP47D.js";import"./inertValue-ByrvH5NY.js";import"./usePopupHandleStore-DArjwTJP.js";import"./DialogRoot-B6Uoobbz.js";import"./x-DREqawpf.js";import"./createLucideIcon-S--tn2u3.js";import"./popover-CPHiHuTv.js";import"./overlay-anchored-D5yGCb-2.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-Cw7VoqPV.js";import"./useRender-CWfdabCu.js";import"./TooltipProvider-CY9zY-KE.js";import"./safePolygon-BXsRffqD.js";import"./useFocus-BNBJxfkN.js";import"./FloatingPortalLite-yuMvztpk.js";import"./usePositioner-BycYYJDR.js";import"./DirectionContext-CNw9OywM.js";import"./PopoverPopup-Binv6-er.js";import"./useTriggerFocusGuards-CxYcp0La.js";import"./useTriggerSwitchTransition-Bou4P0lq.js";import"./useAnchoredPopupScrollLock-CamAq709.js";import"./ToolbarRootContext-BLtykEl2.js";import"./PreviewCardPopup-CYTdwqBE.js";import"./use-group-length-BC2xXIqb.js";import"./thumbs-up-g_N-lSZF.js";import"./ban-CjY0174B.js";import"./index-B8k91cqS.js";import"./Indicator-BFD5B-br.js";import"./Button-CVhNIkcr.js";import"./loader-circle-DBTtxO6e.js";import"./index-BQtWxsvZ.js";import"./helpers-0FUCBKP8.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-eABAnxuA.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BxpC9r4U.js";import"./scale-DbZxKfeI.js";import"./flask-conical-CR6bq3GP.js";import"./square-pen-lnltTRxN.js";import"./index-Cs6kaUCn.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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

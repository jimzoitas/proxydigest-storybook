import{r as v,j as r}from"./iframe-PRbeaco5.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-D2oBYC7c.js";import{B}from"./button-XOU6XfEY.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-BzMH-9QR.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BD3uKU02.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-DARhs2Er.js";import"./dialog-19wzNoB0.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DzI3Bh0R.js";import"./overlay-events-KH0AwDSw.js";import"./as-child-button-Ds7F5cFm.js";import"./AlertDialogTrigger-CYxiGl5F.js";import"./DialogTrigger-Ctjw62l4.js";import"./useIsoLayoutEffect-BY7vlNel.js";import"./useRenderElement-BiO2GhgR.js";import"./useOpenInteractionType-BRDdXRM2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CuNDBZ5I.js";import"./useOnMount-BpCq994W.js";import"./useAnimationFrame-CGM7pA9k.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DDk-dMBj.js";import"./index-C4Gi-GCc.js";import"./index-jo9OeEl_.js";import"./reason-parts-B-uZDyLN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Brz9BwYZ.js";import"./with-selector-BDARb9YH.js";import"./useValueAsRef-Lg8kfqFO.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CKsMIfhq.js";import"./useOpenChangeComplete-CCuOtL1o.js";import"./useTransitionStatus-Bciy_NVo.js";import"./useValueChanged-B3CaI0hi.js";import"./store-CavrCiL1.js";import"./useButton-BhexMqY1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CRbAULKe.js";import"./composite-DrRmP47D.js";import"./inertValue-DqWXrZBd.js";import"./usePopupHandleStore-DWMfKEuC.js";import"./DialogRoot-BpDDJxe3.js";import"./x-DdR3jSES.js";import"./createLucideIcon-CrJ2zuZo.js";import"./popover-YKoOVY1d.js";import"./overlay-anchored-C-v508JL.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-D2cVog1q.js";import"./useRender-Bspd7swU.js";import"./TooltipProvider-DisRIAy9.js";import"./safePolygon-LThQOx9A.js";import"./useFocus-sTm8XJjG.js";import"./FloatingPortalLite-D5HC09Et.js";import"./usePositioner-B1OTMtp_.js";import"./DirectionContext-CvArcpet.js";import"./PopoverPopup-CE0AazCJ.js";import"./useTriggerFocusGuards-D4K1Bujo.js";import"./useTriggerSwitchTransition-Aq0BiQwl.js";import"./useAnchoredPopupScrollLock-A7jtI_AM.js";import"./ToolbarRootContext-B5232XgZ.js";import"./PreviewCardPopup-CMSQx4zk.js";import"./use-group-length-1bVsSzZK.js";import"./thumbs-up-C2IgFXRg.js";import"./ban-Esq4Wu_r.js";import"./index-B8k91cqS.js";import"./Indicator-CYXjDA7y.js";import"./Button-CkhdXyTE.js";import"./loader-circle-DNfQmgEq.js";import"./index-BQtWxsvZ.js";import"./helpers-CHloZ80O.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BMJJc5eV.js";import"./schemas-C5jySIcZ.js";import"./scale-DHtRIMuS.js";import"./flask-conical-BXSmUztC.js";import"./square-pen-DKW40BCi.js";import"./index-DouI9q8x.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const ct={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const pt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,pt as __namedExportsOrder,ct as default};

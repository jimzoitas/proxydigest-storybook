import{r as v,j as r}from"./iframe-CfKBnCUd.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CYy59yur.js";import{B}from"./button-c76I_tU3.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-QuMBGNdU.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BoZuDePR.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-CsgGgV2V.js";import"./dialog-D5F-Fph-.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-3Z-qgVaF.js";import"./overlay-events-HAtPEPXs.js";import"./as-child-button-CRQTXkfH.js";import"./AlertDialogTrigger-BN5TbnwI.js";import"./DialogTrigger-DKCMaiqO.js";import"./useIsoLayoutEffect-BglMdVdz.js";import"./useRenderElement-Dmrbhuur.js";import"./useOpenInteractionType-DsiEx0sn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-C5NVk_HA.js";import"./useOnMount-DtaYkCmB.js";import"./useAnimationFrame-C-xyWkvy.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DQ6uVMVH.js";import"./index-DUJ6hegu.js";import"./index-CGR0KIYx.js";import"./reason-parts-DSiXyT6r.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BOwTw7pb.js";import"./with-selector-DSY6396l.js";import"./useValueAsRef-DhMwZSuy.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DsE4WGBW.js";import"./useOpenChangeComplete-BojOYX_D.js";import"./useTransitionStatus-tPLCSNkN.js";import"./useValueChanged-PTVN_jcE.js";import"./store-D4wyFsu9.js";import"./useButton-BAU3lwms.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BiWTZ0sb.js";import"./composite-DrRmP47D.js";import"./inertValue-DysnPYIo.js";import"./usePopupHandleStore-B00NbtTL.js";import"./DialogRoot-DIqRC-Wv.js";import"./x-BCo7f3c7.js";import"./createLucideIcon-CshIKdXh.js";import"./popover-4tsz3L0W.js";import"./overlay-anchored-D4q4B3NF.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-DNusnqAx.js";import"./useRender-DMd5YUHM.js";import"./TooltipProvider-CtmHUHec.js";import"./safePolygon-E1fGsQy2.js";import"./useFocus-BgOUS6ej.js";import"./FloatingPortalLite-D6I1jRrr.js";import"./usePositioner-9fPbnh5E.js";import"./DirectionContext-kyJDBViA.js";import"./PopoverPopup-BmDXCwrl.js";import"./useTriggerFocusGuards-DiFVs4Hn.js";import"./useTriggerSwitchTransition-DtEeM4lj.js";import"./useAnchoredPopupScrollLock-CMa3NISR.js";import"./ToolbarRootContext-BV7xBPcd.js";import"./PreviewCardPopup-WEyuBj3o.js";import"./use-group-length-cqh620CS.js";import"./thumbs-up-BJyyUf_f.js";import"./ban-BJDvAMDz.js";import"./index-B8k91cqS.js";import"./Indicator-CMcnCfuK.js";import"./Button-BUg9ec9J.js";import"./loader-circle-BOtkCW1F.js";import"./index-BQtWxsvZ.js";import"./helpers-TWQEfW5K.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-DAoSe7Kw.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Cehunzpc.js";import"./scale-CaJKP35y.js";import"./flask-conical-BrZy9UhA.js";import"./square-pen-CHh99ySA.js";import"./index-B6BjqtH9.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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

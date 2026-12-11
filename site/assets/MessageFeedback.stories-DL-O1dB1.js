import{r as v,j as r}from"./iframe-net_T0jR.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BYQWUt9Q.js";import{B}from"./button-D-62fnWo.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-DVmGlUYy.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CJ79gsFl.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BIxUnlP2.js";import"./dialog-Denlects.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Chyq3msf.js";import"./overlay-events-DzZYNSJq.js";import"./as-child-button-6vnY1gvf.js";import"./AlertDialogTrigger-CxPkpwfh.js";import"./DialogTrigger-Iz2yADmz.js";import"./useIsoLayoutEffect-D9kI9QX9.js";import"./useRenderElement-BKpEJYHh.js";import"./useOpenInteractionType-BAyHUGz1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DUF6Uu4t.js";import"./useOnMount-NjcTu8LR.js";import"./useAnimationFrame-DAcPO0BP.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CbHi_Cr3.js";import"./index-wTPs26Fs.js";import"./index-H0eOenwH.js";import"./reason-parts-CffzR5Pa.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DhkBlt-t.js";import"./with-selector-D_zzDilS.js";import"./useValueAsRef-BJVYUQQy.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CbhWKFqI.js";import"./useOpenChangeComplete-CpDm3r58.js";import"./useTransitionStatus-BdGDmEmg.js";import"./useValueChanged-Dk5VUn_I.js";import"./store-Crj55sJ1.js";import"./useButton-uGD5l5DG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-aLskPbeq.js";import"./composite-DrRmP47D.js";import"./inertValue-6LvUQQqk.js";import"./usePopupHandleStore-BbEN-HKw.js";import"./DialogRoot-Y4_sTufK.js";import"./x-Bpt9rFp_.js";import"./createLucideIcon-ySfb_Ts9.js";import"./popover-CxcgJDcN.js";import"./overlay-anchored-DDDoHrHp.js";import"./numeric-defaults-ob1_9KxY.js";import"./slot-DBqeVdGK.js";import"./useRender-Cb00mRMY.js";import"./TooltipProvider-nlG-06dD.js";import"./safePolygon-gVApHBD8.js";import"./useFocus-DeNrYLOS.js";import"./FloatingPortalLite-BI2HGBhS.js";import"./usePositioner-DezxryFt.js";import"./DirectionContext-BfVZfbn1.js";import"./PopoverPopup-DE7kn3ft.js";import"./useTriggerFocusGuards-Bpy1mPaE.js";import"./useTriggerSwitchTransition-Rpazw7E7.js";import"./useAnchoredPopupScrollLock-BrF25YHd.js";import"./ToolbarRootContext-puOnZfch.js";import"./PreviewCardPopup-DOc_9S-_.js";import"./use-group-length-DVW7SwSl.js";import"./thumbs-up-1oK4yrUl.js";import"./ban-CqFn0J_-.js";import"./index-B8k91cqS.js";import"./Indicator-B43sHxcy.js";import"./Button-DLI6VhVP.js";import"./loader-circle-DX7qnagR.js";import"./index-BQtWxsvZ.js";import"./helpers-kodGup5I.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Lo3yNDmN.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Docn3VRj.js";import"./scale-CbjW6PRe.js";import"./flask-conical-Chd9AiV4.js";import"./square-pen-DeyTHhDG.js";import"./index-D4afthYS.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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

import{r as v,j as r}from"./iframe-6aJQYJQo.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-N-v2b6NT.js";import{B}from"./button-mOJWXdWz.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-DeAiC7aG.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DnHYn6U4.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-ZPF6yEin.js";import"./dialog-Dr2_VpCn.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CVa9UwQS.js";import"./overlay-events-CcaDVlGI.js";import"./as-child-button-DAh54Jji.js";import"./AlertDialogTrigger-DWrxQl7X.js";import"./DialogTrigger-CJHOYw8m.js";import"./useIsoLayoutEffect-C6PZb8P5.js";import"./useRenderElement-D7et4dL4.js";import"./useOpenInteractionType-CO5m0zza.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-B5lX-Yg8.js";import"./useOnMount-DDC98N_5.js";import"./useAnimationFrame-irYD2pR_.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-B2UhPhl0.js";import"./index-BA9BZhRu.js";import"./index-C-S8KWs4.js";import"./reason-parts-BhGAxPkM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DZENkl8T.js";import"./with-selector-BBzbTPyh.js";import"./useValueAsRef-DDHfkRFG.js";import"./FloatingRootStore-si7KNqLd.js";import"./useOpenChangeComplete-CdjPkcCj.js";import"./useTransitionStatus-jtUCUGUd.js";import"./useValueChanged-DHlkswCE.js";import"./store-Cx75Au8_.js";import"./useButton-Bmx4PVjf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DPksKcA3.js";import"./composite-DrRmP47D.js";import"./inertValue-DqTmWVuO.js";import"./usePopupHandleStore-BOLiAcdV.js";import"./DialogRoot-KHdsU7Td.js";import"./x--26pp938.js";import"./createLucideIcon-CQ1q-0TN.js";import"./popover-CL0GyXVW.js";import"./overlay-anchored-BOyXTrbY.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-aMkFYSnS.js";import"./useRender-DliBtbqm.js";import"./TooltipProvider-B1V-ZB4z.js";import"./safePolygon-DQXZAMnf.js";import"./useFocus-BCGfL4dg.js";import"./FloatingPortalLite-BBW5V3zU.js";import"./usePositioner-BjDsCLNo.js";import"./DirectionContext-Dc_f6m_M.js";import"./PopoverPopup-DF1c07pt.js";import"./useTriggerFocusGuards-ChZSF4DZ.js";import"./useTriggerSwitchTransition-tphvh3BZ.js";import"./useAnchoredPopupScrollLock-DrWMgmnv.js";import"./ToolbarRootContext-D7b2Td1H.js";import"./PreviewCardPopup-C_IzyAml.js";import"./use-group-length-ZeNJhO60.js";import"./thumbs-up-Bp9eV6D4.js";import"./ban-B7o63vEz.js";import"./index-B8k91cqS.js";import"./Indicator-hpzsVcFd.js";import"./Button-B2yQw94D.js";import"./loader-circle-NgcDMdpu.js";import"./index-BQtWxsvZ.js";import"./helpers-TxSQuXro.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Bv4iu7vb.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-S8HUXABG.js";import"./scale-C4orcarJ.js";import"./flask-conical-pPjPJIFq.js";import"./square-pen-J4sYWvhh.js";import"./index-ZmUTyYfL.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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

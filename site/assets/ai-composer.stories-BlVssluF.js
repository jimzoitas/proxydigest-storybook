import{j as e,r as m}from"./iframe-LJEozY43.js";import{A as v,a as B,b as C}from"./ai-composer-C32YFY78.js";import{P as R,a as E,b as k}from"./prompt-input-CFpGhuAc.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-C3dyYwSN.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BfBFGvo5.js";import"./indicator-B2R3HEd2.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DUpvFOrb.js";import"./useButton-CASrFK9P.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-E7CHOYlp.js";import"./useRenderElement-Co2KwXVL.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DRQQvWzG.js";import"./createLucideIcon-YTYhaGKu.js";import"./square-C9tVKKyq.js";import"./arrow-up-qKX-oL3f.js";import"./select-ahjfKvq7.js";/* empty css                    */import"./chevron-down-CxTyIHzq.js";import"./floating-BNEmHnI0.js";import"./check-BCI_0C7X.js";import"./icon-mWvXD6Uz.js";import"./SelectSeparator-onadz1Yv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-B459ru5_.js";import"./reason-parts-Dk1OIPUT.js";import"./FloatingRootStore-BKPbHniG.js";import"./useOpenChangeComplete-DlzS8jFy.js";import"./index-BupiwI5b.js";import"./index-fxMz_jEA.js";import"./useAnimationFrame-D5ZUIULg.js";import"./useOnMount-CY5gKTBz.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-3xhFi5CP.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-gPJEHsQv.js";import"./with-selector-BLsMEFPa.js";import"./useTimeout-BOe9QgIO.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BMdrFcf-.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BeHzGl-Y.js";import"./useValueAsRef-BfEoZfqo.js";import"./useSetFieldFocused-DSeYtrHq.js";import"./useBaseUiId-qNGQFyYy.js";import"./getPseudoElementBounds-D0in98U_.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-lZxdCE1y.js";import"./useOpenInteractionType-CwqusuH2.js";import"./useTypeahead-CQipz2d6.js";import"./inertValue-D4kbsgRb.js";import"./CompositeList-BzYF7_Fy.js";import"./useCompositeListItem-BQsQZKRZ.js";import"./usePositioner-Cs4eD9X2.js";import"./DirectionContext-B4w9uAJA.js";import"./useAnchoredPopupScrollLock-DUC30x_k.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-ZcDY0DQ-.js";import"./composite-DrRmP47D.js";import"./CSPContext-BK1uTE-J.js";import"./sparkles-Baq6_MhP.js";import"./text-CFIrYmo_.js";import"./useRender-Df0Jv_VL.js";import"./paperclip-CvBNk7Gi.js";import"./plus-BF6B_HCR.js";import"./book-open-Dn5uGotc.js";import"./book-BHyODniT.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-CBDIQj4T.js";import"./TooltipProvider-D3N6-BU3.js";import"./store-D4tEbWxG.js";import"./safePolygon-BjOBlo91.js";import"./useFocus-DwbRY6r8.js";import"./usePopupHandleStore-Ck5eYjaX.js";import"./FloatingPortalLite-BfO1Yfct.js";import"./textarea-CkMkjksa.js";import"./menu-parts-B3mMe-Ah.js";import"./chevron-right-Bnu-6YXD.js";import"./circle-CSN3kne0.js";import"./MenuSubmenuTrigger-DS1WjUf3.js";import"./useTriggerSwitchTransition-qgHJowol.js";import"./getHighlightReason-ZMiIevuS.js";import"./Separator-D-_1kELI.js";import"./input-CyT6e-JR.js";import"./Input-KDcHAb-Z.js";import"./MenuList-C6p6Ka0S.js";import"./CompositeItem-DNfxkTQh.js";import"./useCompositeItem-CciDqKB3.js";import"./useTriggerFocusGuards-BnxiOM9C.js";import"./filter-DaWPSXCD.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CM9BO2RD.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isSubmitting: true,
    fill: "gradient"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <HomeControlsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const overlays = within(canvasElement.ownerDocument.body);
    const message = canvas.getByRole("textbox", {
      name: "Message"
    });
    const send = canvas.getByRole("button", {
      name: labels.send
    });
    await expect(send).toBeDisabled();
    await userEvent.type(message, "Draft a recipe");
    await expect(send).toBeEnabled();
    // Portable stories run without a rendered stylesheet in jsdom.
    if (canvasElement.ownerDocument.fonts) {
      await expect(getComputedStyle(send).backgroundImage).toContain("linear-gradient(");
    }
    await userEvent.click(canvas.getByRole("button", {
      name: "Attach files"
    }));
    await expect(await overlays.findByRole("menuitem", {
      name: "Upload a file"
    })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    const select = canvas.getByRole("combobox", {
      name: "Select an agent"
    });
    await userEvent.click(select);
    await userEvent.click(await overlays.findByRole("option", {
      name: "Regulatory"
    }));
    await expect(select).toHaveTextContent("Regulatory");
    await expect(message).toHaveValue("Draft a recipe");
    await userEvent.click(send);
    const stop = await canvas.findByRole("button", {
      name: labels.stop
    });
    await expect(message).toHaveValue("");
    await userEvent.click(stop);
    await expect(canvas.getByRole("button", {
      name: labels.send
    })).toBeDisabled();
  }
}`,...b.parameters?.docs?.source}}};const Ct=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Ct as __namedExportsOrder,Bt as default};

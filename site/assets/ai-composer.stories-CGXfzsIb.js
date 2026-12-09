import{j as e,r as m}from"./iframe-BUDaFdQ9.js";import{A as v,a as B,b as C}from"./ai-composer-BJ8_Rxls.js";import{P as R,a as E,b as k}from"./prompt-input-DRauXF6H.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-C3kc3Ca4.js";import"./preload-helper-PPVm8Dsz.js";import"./button-B7TW-cx4.js";import"./indicator-CtOc43Zi.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DLUvr9-p.js";import"./useButton-DVqP3gGh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DcSnwA-s.js";import"./useRenderElement-Cjfvgsqw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DfpSPmVe.js";import"./createLucideIcon-hX0SH0rq.js";import"./square-D1nexz5r.js";import"./arrow-up-CmH9PUYy.js";import"./select-CvoRePIA.js";/* empty css                    */import"./chevron-down-niQ89XE8.js";import"./floating-BNEmHnI0.js";import"./check-DYUV24PK.js";import"./icon-C9A822xh.js";import"./SelectSeparator-8nmWA4wn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-ChR2IQtK.js";import"./reason-parts-BXnykhF_.js";import"./FloatingRootStore-BYBzGxjs.js";import"./useOpenChangeComplete-RagWl_mZ.js";import"./index-BvkMOXB4.js";import"./index-D3vewdwn.js";import"./useAnimationFrame-B7gpASwr.js";import"./useOnMount-Ce7taJXD.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-C-kVFQO4.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CPKFAday.js";import"./with-selector-DyP5kNBn.js";import"./useTimeout-BvA7dCdn.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-scHsS7mF.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-D2ra5VDJ.js";import"./useValueAsRef-DtFihlBQ.js";import"./useLabelableId-BzCEImIe.js";import"./useBaseUiId-BGg-IntV.js";import"./getPseudoElementBounds-CTXEx42v.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BnT54ixY.js";import"./useOpenInteractionType-WH1NNcbU.js";import"./useTypeahead-CTeYg5rb.js";import"./inertValue-BtABreOZ.js";import"./CompositeList-DGkTLvTE.js";import"./useCompositeListItem-DMPwA4Y7.js";import"./usePositioner-D7_Mcxsj.js";import"./DirectionContext-B3MjGDN7.js";import"./useAnchoredPopupScrollLock-ZY4-FU2c.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CLj3OxlE.js";import"./composite-DrRmP47D.js";import"./CSPContext-DNT1wG7G.js";import"./sparkles-D8rAZwy1.js";import"./text-Cf-4c0_S.js";import"./useRender-CwM6MYf9.js";import"./plus-CM5g5U_5.js";import"./book-open-u0Giq_1U.js";import"./book-CKnqiZj5.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DLy-cVG3.js";import"./TooltipProvider-D4JVa9kp.js";import"./store-CXvyP9Yz.js";import"./safePolygon-DJg6BQvo.js";import"./useFocus-DkymAfw3.js";import"./usePopupHandleStore-hfPTFmJt.js";import"./FloatingPortalLite-BoH-ft_-.js";import"./textarea-CuJH-DSt.js";import"./menu-parts-C4lsvVfN.js";import"./chevron-right-0frfkhM7.js";import"./circle-MpgZdULX.js";import"./MenuSubmenuTrigger-zpsbOMDj.js";import"./useTriggerSwitchTransition-Bcc9TCAI.js";import"./getHighlightReason-CR-cvCAf.js";import"./Separator-DbMYzm4o.js";import"./input-CJ4e0DMG.js";import"./Input-DqxW2tvU.js";import"./MenuList-CQ2xRcRh.js";import"./CompositeItem-Czgm2Fke.js";import"./useCompositeItem-DiY63_wV.js";import"./useTriggerFocusGuards-BHWIJxHs.js";import"./filter-DoZsCX4X.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-B4PKV2Se.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};const Bt=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Bt as __namedExportsOrder,ht as default};

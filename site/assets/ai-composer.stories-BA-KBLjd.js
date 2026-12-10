import{j as e,r as m}from"./iframe-5IYIHtNU.js";import{A as v,a as B,b as C}from"./ai-composer-D6zayG37.js";import{P as R,a as E,b as k}from"./prompt-input-BxI-_ZPn.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-vppsQjFO.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DiqsIFQ-.js";import"./indicator-DdSMErqU.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-C-4AC3yG.js";import"./useButton-DOJY57Jv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CX8mjKUd.js";import"./useRenderElement-C-dllOPF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CyxEi9BL.js";import"./createLucideIcon-t7kCE7r_.js";import"./square-DLL5ekdj.js";import"./arrow-up-B68qViP6.js";import"./select-B6D75lU6.js";/* empty css                    */import"./chevron-down-CyRV678C.js";import"./floating-BNEmHnI0.js";import"./check-CaXQ6y1x.js";import"./icon-zQcSSR6-.js";import"./SelectSeparator-BTy7fsFc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-TsMP4wkQ.js";import"./reason-parts-EkVY7cXm.js";import"./FloatingRootStore-D_Rm1To1.js";import"./useOpenChangeComplete-D9EMEy8Y.js";import"./index-BXbg8b4M.js";import"./index-Vpo3tMQB.js";import"./useAnimationFrame-QpD_WMCt.js";import"./useOnMount-BTNjBBHR.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CfoSCCcH.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3cncxMi.js";import"./with-selector-Dvjg9qvS.js";import"./useTimeout-eEcWc5Tu.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CV_rUu7j.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CmBIKPYi.js";import"./useValueAsRef-7m00vDeO.js";import"./useLabelableId-DcmhS0IQ.js";import"./useBaseUiId-Bv8Qdtrh.js";import"./getPseudoElementBounds-3eSYRkH6.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DMSoerqt.js";import"./useOpenInteractionType-CIXqar07.js";import"./useTypeahead-DsKcqCY2.js";import"./inertValue-CskU5aEM.js";import"./CompositeList-DH-t8RDt.js";import"./useCompositeListItem-Cktf4lbL.js";import"./usePositioner-CGuB5EDq.js";import"./DirectionContext-CxSFyTcA.js";import"./useAnchoredPopupScrollLock-Ds8hvZAS.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-YBRMCMbK.js";import"./composite-DrRmP47D.js";import"./CSPContext-1JpiCqm0.js";import"./sparkles-Cl-IneA3.js";import"./text-BPrcfDgO.js";import"./useRender-AcY_QFhU.js";import"./paperclip-C_GNRElw.js";import"./plus-DSEl-j8w.js";import"./book-open-Bj8NVmSv.js";import"./book-DmgA_EGC.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-CSlMjtby.js";import"./TooltipProvider-DhVhMRi3.js";import"./store-CnHKYqFE.js";import"./safePolygon-B_XUb4fj.js";import"./useFocus-B2NdjEDA.js";import"./usePopupHandleStore-DK5uOq25.js";import"./FloatingPortalLite-oKHfZ1Kk.js";import"./textarea-o6m-4YSy.js";import"./menu-parts-TU2laB94.js";import"./chevron-right-DMe1tKh_.js";import"./circle-zvHmp1GL.js";import"./MenuSubmenuTrigger-WMeErRFw.js";import"./useTriggerSwitchTransition-Bu9X7aY5.js";import"./getHighlightReason-CbsUNVv-.js";import"./Separator-JNVeee0U.js";import"./input-BE863I2t.js";import"./Input-CzDqBb9_.js";import"./MenuList-BNAzXqp2.js";import"./CompositeItem-DXFSwgwY.js";import"./useCompositeItem-DGcGcDxX.js";import"./useTriggerFocusGuards-BKAQJSSD.js";import"./filter-y-8UaeCC.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-B110JhAh.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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

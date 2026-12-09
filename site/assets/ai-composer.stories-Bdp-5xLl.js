import{j as e,r as m}from"./iframe-_56X44Hs.js";import{A as v,a as B,b as C}from"./ai-composer-t_3vl6S5.js";import{P as R,a as E,b as k}from"./prompt-input-DXtiz1GG.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DuQ09xmf.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Cm1bsUoA.js";import"./indicator-DaXN9-PA.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Drc50tda.js";import"./useButton-B7kTyOtu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Da_oLy_c.js";import"./useRenderElement-CciWZo2i.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Bcg0gLrj.js";import"./createLucideIcon-7ScmQdiu.js";import"./square-B5v-Ft6U.js";import"./arrow-up-xF9vDfrA.js";import"./select-BSUk8GnB.js";/* empty css                    */import"./chevron-down-DWjHUuAg.js";import"./floating-BNEmHnI0.js";import"./check-rZtBOOdX.js";import"./icon-U68nCivv.js";import"./SelectSeparator-B7E31GOJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-C5_8QaqU.js";import"./reason-parts-DurYuqzJ.js";import"./FloatingRootStore-BRHKexKJ.js";import"./useOpenChangeComplete-VP6subOx.js";import"./index-DGhs7yDi.js";import"./index-VeCSKjXa.js";import"./useAnimationFrame-BiNgyYES.js";import"./useOnMount-ClkAGJZC.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-eHXzSb3z.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CPMcSHv5.js";import"./with-selector-DfPJafmd.js";import"./useTimeout--C7fZTn_.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQgP_OjF.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BU8eHQBn.js";import"./useValueAsRef-9rKS0uL_.js";import"./useLabelableId-C2AKgklG.js";import"./useBaseUiId-zgs9yxdm.js";import"./getPseudoElementBounds-B0FU7V8q.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-HEK9YlTT.js";import"./useOpenInteractionType-luVucKG8.js";import"./useTypeahead-Cf8rIKo6.js";import"./inertValue-BiaxdMnb.js";import"./CompositeList-CvwKzuOM.js";import"./useCompositeListItem-CjvWyHrm.js";import"./usePositioner-WSIrxdQK.js";import"./DirectionContext-BSTFnwRP.js";import"./useAnchoredPopupScrollLock-Bgnut9fU.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-_ksP5ewP.js";import"./composite-DrRmP47D.js";import"./CSPContext-BG_Z59u8.js";import"./sparkles-BGHhxyFz.js";import"./text-CLZFInX_.js";import"./useRender-CKPx4Mo2.js";import"./plus-CLOxyDp7.js";import"./book-open-aDo0Mz6P.js";import"./book-CPOPCnCH.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-D6PVe-i_.js";import"./TooltipProvider-CXTiPFR2.js";import"./store-zbUAYGh1.js";import"./safePolygon-Ds_rrs1q.js";import"./useFocus-BbZrdfp5.js";import"./usePopupHandleStore-OpmqdgWh.js";import"./FloatingPortalLite-CIEH7z7H.js";import"./textarea-CvlnduZ_.js";import"./menu-parts-yS6Pk4mT.js";import"./chevron-right-ClKQSuD6.js";import"./circle-Du1gWj3X.js";import"./MenuSubmenuTrigger-C5598rIA.js";import"./useTriggerSwitchTransition-CFQotKzh.js";import"./getHighlightReason-Dvm0IK2E.js";import"./Separator-CzbFa1O6.js";import"./input-1nyn1IQO.js";import"./Input-CWYuFWCC.js";import"./MenuList-DfQhlMMv.js";import"./CompositeItem-BOKNSOlC.js";import"./useCompositeItem-DctSFVf9.js";import"./useTriggerFocusGuards-BJBXi-x4.js";import"./filter-r9FszoJX.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DPXMz8b6.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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

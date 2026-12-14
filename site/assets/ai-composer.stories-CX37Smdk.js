import{j as e,r as m}from"./iframe-dabBkAVH.js";import{A as v,a as B,b as C}from"./ai-composer-yeqVNwEO.js";import{P as R,a as E,b as k}from"./prompt-input-CZiQemoX.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-B0BQhgUR.js";import"./preload-helper-PPVm8Dsz.js";import"./button-D9FiwkIH.js";import"./indicator-1IAnHVep.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BDU1n8eZ.js";import"./useButton-CMdBFZvI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DgfjVeCV.js";import"./useRenderElement-rc2JF_xQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CXJ1mjmi.js";import"./createLucideIcon-X_Lnu825.js";import"./square-DTgviLll.js";import"./arrow-up-B98-0vAE.js";import"./select-D1KW_SrL.js";/* empty css                    */import"./chevron-down-C0l0B-7Z.js";import"./floating-BNEmHnI0.js";import"./check-BHKTtaxE.js";import"./icon-DtRt3B5o.js";import"./SelectSeparator-JmxuiR6M.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CneR13XH.js";import"./reason-parts-CCIHeiG3.js";import"./FloatingRootStore-D7gMhtP2.js";import"./useOpenChangeComplete-C0tDuRvw.js";import"./index-zawmmBQJ.js";import"./index--355l5Eh.js";import"./useAnimationFrame-B_NLnW7h.js";import"./useOnMount-C-SbQmne.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BZMU7m-I.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CiFF1gwA.js";import"./with-selector-BJpiqjkU.js";import"./useTimeout-JezD2cwt.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DQB0EswQ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cjb8joPd.js";import"./useValueAsRef-DJPPZLDl.js";import"./useSetFieldFocused-FJxEYvCV.js";import"./useBaseUiId-DJyKjdf_.js";import"./getPseudoElementBounds-B0yLTrmg.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DkgwSQeh.js";import"./useOpenInteractionType-Oq8xleSm.js";import"./useTypeahead-fzKcNREi.js";import"./inertValue-BsQm4F06.js";import"./CompositeList-BHWmwjDF.js";import"./useCompositeListItem-DwrxHhPt.js";import"./usePositioner-f2iH6L6-.js";import"./DirectionContext-CLyMbx6z.js";import"./useAnchoredPopupScrollLock-BFk9gkDz.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DfgCjerw.js";import"./composite-DrRmP47D.js";import"./CSPContext-DpSOikDc.js";import"./sparkles-Cp46xpgB.js";import"./text-CvBSIIyr.js";import"./useRender-DX09Giy5.js";import"./paperclip-fY_fkJhQ.js";import"./plus-CFgmCadL.js";import"./book-open-BulHIkMR.js";import"./book-Bnr-TkHw.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-BedkFq5B.js";import"./TooltipProvider-CAOylTV4.js";import"./store-CBU86Uma.js";import"./safePolygon-DCTuNZTd.js";import"./useFocus-BWL9Y56d.js";import"./usePopupHandleStore-C_Dx6ZfT.js";import"./FloatingPortalLite-DIfnhDis.js";import"./textarea-3w2Tzzem.js";import"./menu-parts-DTbhfIKm.js";import"./chevron-right-8PQZaJuy.js";import"./circle-BWb0TPGf.js";import"./MenuSubmenuTrigger-D8xDyl15.js";import"./useTriggerSwitchTransition-DJuu6mYZ.js";import"./getHighlightReason-DlZgSNNI.js";import"./Separator-D2tsKsQE.js";import"./input-B6wrJmMM.js";import"./Input-c_pGnvma.js";import"./MenuList-BctAC7qA.js";import"./CompositeItem-DWpvO9Wy.js";import"./useCompositeItem-BmL-RBbG.js";import"./useTriggerFocusGuards-KINf7j8W.js";import"./filter-BGMyUvvK.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-D0ljpfVy.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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

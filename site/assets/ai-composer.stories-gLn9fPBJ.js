import{j as e,r as m}from"./iframe-CePv-lBW.js";import{A as v,a as B,b as C}from"./ai-composer-CN9kLrJL.js";import{P as R,a as E,b as k}from"./prompt-input-CqFwbH19.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CtKNmrVm.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BUAVeTiv.js";import"./indicator-CvFYi5fj.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-labQxlQU.js";import"./useButton-D8Q-0Sn6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CUC3MhZW.js";import"./useRenderElement-CMBnKgDV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DMcvv_z5.js";import"./createLucideIcon-DiXqwjyw.js";import"./square-ZFrgh15h.js";import"./arrow-up-CTzW93X_.js";import"./select-BEK6GCoi.js";/* empty css                    */import"./chevron-down-DC81Za3x.js";import"./floating-BNEmHnI0.js";import"./check-VoNny95e.js";import"./icon-Ch9hrBRw.js";import"./SelectSeparator-VVa1HP0j.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Ww1_l43l.js";import"./reason-parts-Bw5MM_FC.js";import"./FloatingRootStore-BWfvgMIL.js";import"./useOpenChangeComplete-DXzu0P9L.js";import"./index-CRbCcA_c.js";import"./index-Cek0URo6.js";import"./useAnimationFrame-CN-Wwo8Y.js";import"./useOnMount-CWOdLxsK.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-_IAzJR7R.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Do5DmRqN.js";import"./with-selector-DLFMtdh2.js";import"./useTimeout-DPofB2XJ.js";import"./useTransitionStatus-4LO6T39z.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DOntP4aX.js";import"./useValueAsRef-MDqLawUC.js";import"./useSetFieldFocused-BzEkQ8LV.js";import"./useBaseUiId-CADWuBAL.js";import"./getPseudoElementBounds-DC_wBzAi.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-H0fOaYiV.js";import"./useOpenInteractionType-D0e4EEH0.js";import"./useTypeahead-gxsCN2tZ.js";import"./inertValue-H5k_05Lu.js";import"./CompositeList-D0xMZE7u.js";import"./useCompositeListItem-B_g9J-wp.js";import"./usePositioner-BLHsC2T-.js";import"./DirectionContext-iQf1EVj6.js";import"./useAnchoredPopupScrollLock-B0aARRJD.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DGtrrClq.js";import"./composite-DrRmP47D.js";import"./CSPContext-DkVUtOQ1.js";import"./sparkles-DgD7owH-.js";import"./text-CTOA1-7S.js";import"./tooltip-BcKrDLnG.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BeFLOjhj.js";import"./store-Bp7sAq7b.js";import"./safePolygon-BJMij-EF.js";import"./useFocus-BP7niCQN.js";import"./usePopupHandleStore-XoHhHvAM.js";import"./FloatingPortalLite-BIF49pNo.js";import"./useRender-iarS9i92.js";import"./paperclip-BpGHJiEL.js";import"./plus-2j1B9F-E.js";import"./book-open-ByEnh_hV.js";import"./book-CMs2xQuG.js";import"./textarea-HRu80LO-.js";import"./menu-parts-C_qJ4q6s.js";import"./chevron-right-CzzPGx1_.js";import"./circle-BOHTmLyW.js";import"./MenuSubmenuTrigger-DHnWqncL.js";import"./useTriggerSwitchTransition-8egAHt7D.js";import"./getHighlightReason-LHSSb27c.js";import"./Separator-CJivawba.js";import"./input-MHea74j_.js";import"./Input-BGmfcndh.js";import"./MenuList-CwJC09wa.js";import"./CompositeItem-DOMphVE4.js";import"./useCompositeItem-RqZGW3jx.js";import"./useTriggerFocusGuards-CMGFLQ58.js";import"./filter-CNDCvVBj.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-xux4Hr8Z.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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

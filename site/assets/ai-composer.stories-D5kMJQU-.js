import{j as e,r as m}from"./iframe-D4jK_Ide.js";import{A as v,a as B,b as C}from"./ai-composer-BH_5LsX5.js";import{P as R,a as E,b as k}from"./prompt-input-mfqz_-Mb.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-o-xmFA6B.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BzQQ2U7D.js";import"./indicator-D8HVHSqO.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BcWnYPfW.js";import"./useButton-DDev0ud-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B8L085V6.js";import"./useRenderElement-CPECTe_W.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dl21thAE.js";import"./createLucideIcon-CmcOSHWI.js";import"./square-PTblbeFh.js";import"./arrow-up-D5ws29ef.js";import"./select-Bolz98KG.js";/* empty css                    */import"./chevron-down-CG1PU2Ar.js";import"./floating-BNEmHnI0.js";import"./check-K-LOPUSG.js";import"./icon-CyaxRhzS.js";import"./SelectSeparator-CuZOgFkv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DRJtKZgh.js";import"./reason-parts-rOH9-Obl.js";import"./FloatingRootStore-CMu_zZnP.js";import"./useOpenChangeComplete-2j9f9kq9.js";import"./index-7RPOHy_v.js";import"./index-63yOePes.js";import"./useAnimationFrame-Cp4fywOS.js";import"./useOnMount-PmVZDST3.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DB_prrFS.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C_Uk1iwP.js";import"./with-selector-Cung-fQC.js";import"./useTimeout-BeJPMpCg.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BCuDk_Hk.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BHEFrPGS.js";import"./useValueAsRef-Ahi_GGg2.js";import"./useLabelableId-xbaD-QGo.js";import"./useBaseUiId-BTTUuaf-.js";import"./getPseudoElementBounds-nrR8LsrK.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B9aXT9YU.js";import"./useOpenInteractionType-CbqgLbiZ.js";import"./useTypeahead-Co8rKsux.js";import"./inertValue-CHEhegMf.js";import"./CompositeList-CcB-DHzp.js";import"./useCompositeListItem-DKtc7HrF.js";import"./usePositioner-BL659ZPn.js";import"./DirectionContext-BiNc5iFf.js";import"./useAnchoredPopupScrollLock-FJf8dpzW.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-D1XzV9c5.js";import"./composite-DrRmP47D.js";import"./CSPContext-Dyc7rnfy.js";import"./sparkles-_jyI6QDC.js";import"./text-D0-vGb4E.js";import"./useRender-DNGnlcYD.js";import"./plus-DG1Wr1QP.js";import"./book-open-Dh8WsT0E.js";import"./book-BcqHrQVw.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DJ3Qqryu.js";import"./TooltipProvider-D8K78gWv.js";import"./store-CwGdtLsl.js";import"./safePolygon-CEvCbsPG.js";import"./useFocus-BB4W12Wn.js";import"./usePopupHandleStore-enscazjF.js";import"./FloatingPortalLite-CjWN2fNV.js";import"./textarea-DQWr3awj.js";import"./menu-parts-BfnrXFR6.js";import"./chevron-right-Bq6WYAlX.js";import"./circle-BD67_i_F.js";import"./MenuSubmenuTrigger-BNSpygci.js";import"./useTriggerSwitchTransition-QhL6iKwI.js";import"./getHighlightReason-CGGEe52a.js";import"./Separator-Vrma0Fy8.js";import"./input-DjQ0vgpO.js";import"./Input-BRupvgWG.js";import"./MenuList-CtTVRhnd.js";import"./CompositeItem-CVJcMfQD.js";import"./useCompositeItem-B2cy06N1.js";import"./useTriggerFocusGuards-GHibZetv.js";import"./filter-8pqio10O.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-COUYqhKm.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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

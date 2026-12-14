import{j as a}from"./iframe-DqysyKgU.js";/* empty css                      */import{u as d,q as l}from"./store-CDCsEJCQ.js";import{B as v}from"./button-DGi4SVGU.js";import{A as c}from"./autosave-status-BT-TmpBi.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CSJd_h2b.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CdT64rzZ.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DzDUDzx3.js";import"./createLucideIcon-BmqEkrRq.js";import"./scale-DrbEOywZ.js";import"./flask-conical-Drt_6XOQ.js";import"./square-pen-Iu6RpZxP.js";import"./index-C5WJseRw.js";import"./index-B_5hGyID.js";import"./index-2LTfK-9M.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CHVFU_GA.js";import"./useRender-CVeT4MAM.js";import"./useRenderElement-BwAc4f20.js";import"./Indicator-BXeDQzrH.js";import"./cn-a2cGjBH1.js";import"./Button-CCcbkp62.js";import"./useButton-CVLyGkpJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Ctem3BXr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C33TzOET.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-BZschEh9.js";import"./ReactStore-CC-kT2WH.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CL3gZYqn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CE8J6WAs.js";import"./with-selector-CnG-1beq.js";import"./FloatingRootStore-B4k8gGW5.js";import"./useOpenChangeComplete-CLngVyGY.js";import"./useAnimationFrame-Cm-t9yFf.js";import"./useOnMount-DwVLf5U5.js";import"./useTimeout-BCua0deO.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-B-y59qjF.js";import"./store-Vi8CYh6Z.js";import"./useValueAsRef-_OXW-Tp4.js";import"./useBaseUiId-B-N8Ci_0.js";import"./safePolygon-DUCwM5bW.js";import"./useFocus-EzpTrmwv.js";import"./usePopupHandleStore-BaNvO3-1.js";import"./FloatingPortalLite-CCshFx5h.js";import"./usePositioner-CB9gWms4.js";import"./DirectionContext-DjAW27GI.js";import"./ProxyLoader-DGn65RqM.js";import"./numeric-defaults-Cin2B-GS.js";import"./useTranslation-BYiDQyBQ.js";import"./circle-check-D7jFVQkO.js";import"./circle-alert-BsyVMt2Y.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ht={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "loading"
          }
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "success"
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "error"
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SaveJourney />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "loading"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", {
      name: "success"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await userEvent.click(canvas.getByRole("button", {
      name: "error"
    }));
    const details = canvas.getByRole("button", {
      name: "Save failed. Show details"
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required");
    await userEvent.keyboard("{Escape}");
    await expect(details).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};const _t=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,_t as __namedExportsOrder,Ht as default};

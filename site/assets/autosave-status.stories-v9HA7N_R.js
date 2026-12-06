import{j as a}from"./iframe-BvKG2hmr.js";/* empty css                      */import{u as d,o as l}from"./store-DrIXchdA.js";import{B as v}from"./button-DpIHx0d0.js";import{A as c}from"./autosave-status-jAc_xzVe.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DYy_vemd.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Y5Ruc313.js";import"./schemas-CZ5Z7o0w.js";import"./scale-DOvo2o-U.js";import"./createLucideIcon-7gZeaaV_.js";import"./flask-conical-B5jxRq02.js";import"./square-pen-BdHt7ITp.js";import"./index-wPg_C-N9.js";import"./index-CTRxjKYD.js";import"./index-DU9oJHbo.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DLbtRy8Y.js";import"./useRender-1rHdIjrU.js";import"./useRenderElement-D3syHyt7.js";import"./Indicator-Bxbksl2K.js";import"./cn-a2cGjBH1.js";import"./Button-CiCv3OlE.js";import"./useButton-DxPmPj24.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BYK1Xqk2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-0Eu6bXo7.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-BD7NL93q.js";import"./ReactStore-BJA3loKW.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BLsju6ow.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DroXvWRG.js";import"./with-selector-huFJEmNf.js";import"./FloatingRootStore-aY10jeDd.js";import"./useOpenChangeComplete-DJT7XDwD.js";import"./useAnimationFrame-DlNPZ51J.js";import"./useOnMount-BWrcHFFk.js";import"./useTimeout-Bz8Z_ki0.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D8PXNEVT.js";import"./store-CtHdYDeG.js";import"./useValueAsRef-Cr94Wo-c.js";import"./useBaseUiId-CgG5Qfj8.js";import"./safePolygon-CvAX8Ztm.js";import"./useFocus-DdByACpW.js";import"./usePopupHandleStore-BNuX56hY.js";import"./FloatingPortalLite-GGq7c7sF.js";import"./usePositioner-BaKkcufY.js";import"./DirectionContext-CkVjLvmb.js";import"./ProxyLoader-CztnKvN4.js";import"./numeric-defaults-DiayYBSE.js";import"./useTranslation-BP-9cncP.js";import"./circle-check-MCFKJcIi.js";import"./circle-alert-BD2lw3GB.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Tt={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const Ut=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,Ut as __namedExportsOrder,Tt as default};

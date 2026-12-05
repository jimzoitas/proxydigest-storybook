import{j as a}from"./iframe-xI1j1b_o.js";/* empty css                      */import{u as d,o as l}from"./store-BoIttukP.js";import{B as v}from"./button-gR5NpjCN.js";import{A as c}from"./autosave-status-CJKR9oTF.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-L5dlS-8B.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C60ns-Lf.js";import"./schemas-CZ5Z7o0w.js";import"./scale-DkUxtlte.js";import"./createLucideIcon-ChcMI6cU.js";import"./flask-conical-CjmMRtxX.js";import"./square-pen-DujpkwPi.js";import"./index-CVE8-Dw1.js";import"./index-DClYGCIA.js";import"./index-q7ieZRKB.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-D77Wndzu.js";import"./useRender-Cy_roN-4.js";import"./useRenderElement-CGWbO3nQ.js";import"./Indicator-zjvEVUML.js";import"./cn-a2cGjBH1.js";import"./Button-B45jDJ-7.js";import"./useButton-BR1NpAqu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect--llidEPv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-YX282nRj.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-CJEiepcZ.js";import"./ReactStore-B0BLWKip.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bf5OmBST.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CKlxDZio.js";import"./with-selector-Cj9_bQIR.js";import"./FloatingRootStore-B1draC7u.js";import"./useOpenChangeComplete-GVXJCAxk.js";import"./useAnimationFrame-Dgu5lIiX.js";import"./useOnMount-CJnAtO0A.js";import"./useTimeout-CCt-75gP.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DCWLHRB3.js";import"./store-B7AVgYML.js";import"./useValueAsRef-DPDjY2EL.js";import"./useBaseUiId-DNZWnl3d.js";import"./safePolygon-D8GrujP_.js";import"./useFocus-Cwm70KZl.js";import"./usePopupHandleStore-D7MSgakH.js";import"./FloatingPortalLite-CuTl7IFO.js";import"./usePositioner-BCYZlM-V.js";import"./DirectionContext-CWXZ22ls.js";import"./ProxyLoader-bCTv8KfJ.js";import"./numeric-defaults-DiayYBSE.js";import"./useTranslation-1H2542FT.js";import"./circle-check-CVQdbywZ.js";import"./circle-alert-BnWz6qMb.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Tt={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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

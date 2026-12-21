import{j as a}from"./iframe-DZlfZxgh.js";/* empty css                      */import{u as d,q as l}from"./store-CL1NZVCU.js";import{B as v}from"./button-FbN0dqQt.js";import{A as c}from"./autosave-status-C_ShbqKW.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CDEQhHkV.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BEw2-uE-.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CgDwRN_s.js";import"./createLucideIcon-DvlpatdI.js";import"./scale-jWIcKHO1.js";import"./flask-conical-CxbbaFpC.js";import"./square-pen-CLRHXInn.js";import"./index-BjI62BeS.js";import"./index-rqOjVtDJ.js";import"./index-BWr3JY0l.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BABQliNN.js";import"./useRender-BCDGkYrN.js";import"./useRenderElement-BatM94ws.js";import"./Indicator-q_xynnaA.js";import"./cn-a2cGjBH1.js";import"./Button-_KlEvkjk.js";import"./useButton-0adXIdgO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect--hULFuDm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dooa_KMi.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-BZzOQAt-.js";import"./ReactStore-CXBogrOo.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-QSjOkyVD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIQakX7N.js";import"./with-selector-f2NV4ki9.js";import"./FloatingRootStore-l7P0TtTF.js";import"./useOpenChangeComplete-DDzNAQ3G.js";import"./useAnimationFrame-DWW5D_6g.js";import"./useOnMount-1wlILWuH.js";import"./useTimeout-BZrRLMR1.js";import"./useTransitionStatus-CAl2Hdxo.js";import"./store-CLV0Y5XP.js";import"./useValueAsRef-D5ESP1Wr.js";import"./useBaseUiId-CWs3DqZB.js";import"./safePolygon-CgSLW6QN.js";import"./useFocus-B3Lu5daF.js";import"./usePopupHandleStore-CBnUUYIH.js";import"./FloatingPortalLite-Dt1FY6Jm.js";import"./usePositioner-zYdhqnYo.js";import"./DirectionContext-DfkWVFdp.js";import"./ProxyLoader-dSuZXdgg.js";import"./numeric-defaults-BBH2NAi5.js";import"./useTranslation-Cx5iQgmp.js";import"./circle-check-5V06R6Nc.js";import"./circle-alert-Dn2_1B80.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ut={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const Ht=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,Ht as __namedExportsOrder,Ut as default};
